# Providers

## Choose the integration shape

Generic [ACP](../user/providers-acp.md) follows the spec. No per-agent branches, private APIs or
vendor credential and history readers. Report violations upstream with a minimal transcript and
spec section. Fix misleading T3 permission claims here.

A dedicated driver needs explicit maintainer approval. Precedent grants no exception.
Reserve [ACP flavors](../../packages/provider-acp) for first-party extensions and native
[adapters](../../packages/provider-core/src/server/ProviderAdapter.ts) for non-ACP protocols.
Use `ProviderHost` instead of importing the server. Keep client exports browser and mobile safe.

## Review boundaries

- Isolate caches, sessions and credentials by instance. Strip unconfigured ambient credentials.
  Scope native IDs to session and thread. Route late updates by subagent. Never settle its parent.
- Pass the thread's authenticated T3 MCP server to the provider. Keep turns running if it's unreachable.
- [Shared processes](../../packages/provider-acp/src/server/SharedAcpProcess.ts) must isolate cwd,
  MCP credentials, cancellation and cleanup. Never put thread credentials in shared env.
  Give `agy` a private process for MCP commands because it keeps them alive past session close.
- Expose only permission modes the provider enforces natively. Never emulate a mode by
  auto-answering approvals. Fall back to Supervised if a saved mode disappears.
  Preserve native option IDs and always allow users to decline.
- Advertise only supported capabilities. Plan mode requires plan cards.
  Wait for advertised options. `Default` clears model selection.
- Keep probes passive. Never start MCP, hooks or login in background checks. Update only proven
  installer-owned binaries. Keep uploads outside the workspace.
- Gate Stop on the provider's turn-start signal. Settle pending tools, subagents and requests
  on every exit. Check pending work and listening servers before recycling a process.
- Report quota limits as `usage_limit` with the reset time when known. When the provider tells a
  short rate limit apart, keep the ordinary failure class and set `rateLimited` on the event.
- Bump `updatedAt` on every [manifest](../../apps/server/src/provider/model-manifest.json) edit.
  Replay real recordings through orchestration. Register every adapter in `adapterContract`.
- A captain only talks and coordinates. Leave out T3's general instructions and remove the agent's own
  tools where the provider allows it. Never narrow the modes of the threads it runs.

## Named agents in chat

A thread can talk to a [named agent](../user/agent-definitions.md#chat-with-an-agent) directly.
The client sends only the agent's name, as `agent` on the message's context. At turn start the
server reads the definition from the thread's checkout and the T3 home, then puts its
instructions ahead of the user's text in the prompt the provider gets. Instructions never go over
the client wire and never enter the transcript, so every client and connection mode stays the same
size, and a file edit applies to the next turn.

The instructions go once per provider conversation, not on every turn, because a definition can run
to many kilobytes. `agentAlreadyInstructed` (`orchestration-v2/agentChat.ts`) skips them only when
the previous delivered turn on the same provider thread went to the same agent. A fresh context, a
compaction, a failed turn, a provider switch, or another agent in between sends them again. Steered
messages join a running turn and carry no instructions. Picking an agent changes the composer's
model, never the thread's permissions, plan mode, or checkout.

`delegate_task` with `agent` takes the same path, so the instructions are never sent twice. The
child's first message names the agent instead of quoting the instructions, and turn start sends
them once. A follow-up in that thread names the same agent and skips them. Clients show a
thread's agent from its latest user message, so a delegated child or another device's pick opens
on the right agent. This device's own pick, including Default, overrides it.
