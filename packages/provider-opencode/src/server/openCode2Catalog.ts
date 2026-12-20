import type { OpenCodeClient } from "@opencode/client/effect";
import * as Effect from "effect/Effect";

import * as OpenCodeRuntime from "./OpenCodeRuntime.ts";
import { openCodePrice, type OpenCode2Catalog } from "./status.ts";

// Cold catalogs take seconds; model reads already retry empty catalogs.
const PROVIDER_NAME_TIMEOUT = "3 seconds";
const AGENT_TIMEOUT = "3 seconds";
// A settled catalog needs CATALOG_STABLE_READS reads inside the probe's 5 second budget, so this
// must stay short even when OpenCode never answers.
const DEFAULT_MODEL_TIMEOUT = "500 millis";

const locationOf = (directory: string | undefined) =>
  directory === undefined ? {} : { location: { directory } };

const listProviders = (client: OpenCodeClient, directory: string | undefined) =>
  client.provider.list(locationOf(directory)).pipe(Effect.map((list) => list.data));

/** OpenCode's own pick (configured default, else its fallback); optional, so it cannot stall models. */
const readDefaultModel = (client: OpenCodeClient, directory: string | undefined) =>
  client.model.default(locationOf(directory)).pipe(
    Effect.map((result) => result.data),
    Effect.timeout(DEFAULT_MODEL_TIMEOUT),
    Effect.orElseSucceed(() => undefined),
  );

// Only primary agents can run a thread's turns; subagents are the model's own tools.
const listAgents = (client: OpenCodeClient, directory: string | undefined) =>
  client.agent.list(locationOf(directory)).pipe(
    Effect.timeout(AGENT_TIMEOUT),
    Effect.map((list) =>
      list.data
        .filter((agent) => !agent.hidden && agent.mode !== "subagent")
        .map((agent) => ({ id: agent.id, name: agent.name })),
    ),
    Effect.orElseSucceed(() => []),
  );

const readCatalog = <E>(
  client: OpenCodeClient,
  directory: string | undefined,
  providers: Effect.Effect<ReadonlyArray<{ readonly id: string; readonly name: string }>, E>,
): Effect.Effect<OpenCode2Catalog, OpenCodeRuntime.OpenCodeRuntimeError> =>
  Effect.all(
    {
      // Callers bound the read: a busy host can hold it past OpenCode's own activation wait.
      models: client.model.list(locationOf(directory)).pipe(Effect.map((list) => list.data)),
      providers,
      defaultModel: readDefaultModel(client, directory),
      agents: listAgents(client, directory),
    },
    { concurrency: "unbounded" },
  ).pipe(
    Effect.map(({ models, providers, defaultModel, agents }) => {
      const providerNames = new Map(providers.map((provider) => [provider.id, provider.name]));
      const catalogModels = models.map((model) => {
        const providerName = providerNames.get(model.providerID);
        const baseCost = model.cost.find((cost) => cost.tier === undefined);
        return {
          providerID: model.providerID,
          id: model.id,
          name: model.name,
          ...(providerName ? { providerName } : {}),
          variants: model.variants.map((variant) => ({ id: variant.id })),
          family: model.family,
          released: model.time.released,
          deprecated: model.status === "deprecated",
          ...(baseCost ? { price: openCodePrice(baseCost) } : {}),
          ...(model.providerID === defaultModel?.providerID && model.id === defaultModel.id
            ? { isDefault: true }
            : {}),
        };
      });
      return { models: catalogModels, agents };
    }),
    Effect.mapError(
      (cause) =>
        new OpenCodeRuntime.OpenCodeRuntimeError({
          operation: "model.list",
          detail: "The OpenCode server could not list its models.",
          cause,
        }),
    ),
  );

/** Provider names and agents are optional decoration; bound their reads so models cannot stall. */
export const loadOpenCode2Catalog = (client: OpenCodeClient, directory: string | undefined) =>
  readCatalog(
    client,
    directory,
    listProviders(client, directory).pipe(
      Effect.timeout(PROVIDER_NAME_TIMEOUT),
      Effect.orElseSucceed(() => []),
    ),
  );

/**
 * Missing provider names would relabel every model, so a read nothing settles needs them. A cold
 * location can take longer than the name timeout, so they share the caller's bound with the models.
 */
export const loadOpenCode2DirectoryCatalog = Effect.fn(
  "OpenCodeRuntime.loadOpenCode2DirectoryCatalog",
)((client: OpenCodeClient, directory: string | undefined) =>
  readCatalog(client, directory, listProviders(client, directory)),
);
