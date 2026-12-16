import { expect, it } from "vite-plus/test";

import { selectJetBrainsFileBridge, type JetBrainsBridge } from "./jetBrainsBridge";

it("routes only this server's project files to the native bridge", () => {
  const bridge: JetBrainsBridge = {
    protocolVersion: 1,
    projectPath: "C:/work/project",
    openFile: async () => {},
  };
  const primary = {
    httpBaseUrl: "http://localhost:6071",
    target: { _tag: "PrimaryConnectionTarget" },
  } as never;
  const select = (connection: unknown, targetPath: string) =>
    selectJetBrainsFileBridge({
      bridge,
      connection: connection as never,
      origin: "http://localhost:6071",
      targetPath,
    });
  expect(select(primary, "C:/work/project/src/example.ts:12:4")).toBe(bridge);
  expect(select(primary, "C:/work/project-other/example.ts")).toBeNull();
  expect(select(primary, "C:/work/project/../example.ts")).toBeNull();
  expect(
    select(
      { httpBaseUrl: "https://remote.example", target: { _tag: "PrimaryConnectionTarget" } },
      "C:/work/project/src/example.ts",
    ),
  ).toBeNull();
  expect(
    select(
      {
        httpBaseUrl: "http://localhost:6071/relay/remote",
        target: { _tag: "RelayConnectionTarget" },
      },
      "C:/work/project/src/example.ts",
    ),
  ).toBeNull();
  expect(select(null, "C:/work/project/src/example.ts")).toBeNull();
});
