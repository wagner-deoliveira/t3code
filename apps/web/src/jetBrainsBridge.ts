import type { EnvironmentId } from "@t3tools/contracts/baseSchemas";
import { splitFilePathPosition, type FilePathPosition } from "@t3tools/shared/fileLinks";
import { workspaceRelativeFilePath } from "@t3tools/shared/path";

import { readPreparedConnection } from "./state/session";

export interface JetBrainsBridge {
  readonly protocolVersion: 1;
  readonly projectPath: string;
  readonly openFile: (position: FilePathPosition) => Promise<void>;
}

export interface JetBrainsClient {
  readonly protocolVersion: 1;
  readonly addSelection: (selection: unknown) => void;
}

export function selectJetBrainsFileBridge(input: {
  readonly bridge: JetBrainsBridge | undefined;
  readonly connection: ReturnType<typeof readPreparedConnection>;
  readonly origin: string;
  readonly targetPath: string;
}): JetBrainsBridge | null {
  const { bridge, connection } = input;
  if (bridge?.protocolVersion !== 1) return null;
  if (connection?.target._tag !== "PrimaryConnectionTarget") return null;
  if (new URL(connection.httpBaseUrl).origin !== input.origin) return null;
  const relativePath = workspaceRelativeFilePath(
    splitFilePathPosition(input.targetPath).path,
    bridge.projectPath,
  );
  if (relativePath === null || relativePath === "." || relativePath.split(/[/\\]/).includes("..")) {
    return null;
  }
  return bridge;
}

export function readJetBrainsFileBridge(
  environmentId: EnvironmentId,
  targetPath: string,
): JetBrainsBridge | null {
  if (typeof window === "undefined") return null;
  return selectJetBrainsFileBridge({
    bridge: window.t3JetBrains,
    connection: readPreparedConnection(environmentId),
    origin: window.location.origin,
    targetPath,
  });
}
