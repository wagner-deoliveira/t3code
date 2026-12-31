<p align="center">
  <a href="https://t3.codes">
    <img src="./assets/prod/t3-black-web-icon-192x192.png" width="80" height="80" alt="T3 Code logo" />
  </a>
</p>

<h1 align="center">T3 Code</h1>

<p align="center">
  <a href="https://github.com/wagner-deoliveira/t3code/actions/workflows/fork-release.yml"><img src="https://github.com/wagner-deoliveira/t3code/actions/workflows/fork-release.yml/badge.svg" alt="Fork release" /></a>
</p>

<p align="center">The open-source control plane for coding agents.</p>

<p align="center">
  <a href="https://t3.codes/download"><strong>Download</strong></a> ·
  <a href="https://apps.apple.com/us/app/t3-code-remote-claude-more/id6787819824">iOS</a> ·
  <a href="https://play.google.com/store/apps/details?id=com.t3tools.t3code">Android</a> ·
  <a href="https://app.t3.codes">Web</a> ·
  <a href="./docs/user/README.md">Docs</a> ·
  <a href="https://discord.gg/jn4EGJjrvv">Discord</a>
</p>

<p align="center">
  <a href="https://t3.codes">
    <img src="./.github/readme/hero.webp" width="100%" alt="T3 Code on desktop with a finished Claude thread, next to the phone app asking to approve a command from Codex" />
  </a>
</p>

T3 Code runs the coding agents on your machine and gives them one fast interface. Start a thread at your desk, then approve the next step from your phone.

Use your existing agent subscription or API key. T3 Code is free and open source.

## What's different in this fork?

This fork builds on [T3 Code](https://github.com/pingdotgg/t3code) and adds:

- **Named agents for delegation:** Define reusable agents per project or in your T3 home, with their own instructions, provider, model, permissions, and workspace isolation. See [agent definitions](./docs/user/agent-definitions.md) and the [examples](./docs/user/examples/agents/).
- **OpenCode agent selection:** Choose an OpenCode primary agent in model options, or bind **Composer: Cycle Agent** to switch agents. The fork also improves loading models discovered by OpenCode 2 plugins. See [OpenCode agents](./docs/user/providers-opencode.md#agents).
- **JetBrains plugin for WebStorm:** The fork includes a plugin for WebStorm 2026.3 or later. It puts T3 Code in a tool window, shares a background server with the desktop app, and lets you send editor selections to a thread. See the [plugin setup guide](https://github.com/wagner-deoliveira/t3code/tree/main/apps/jetbrains).
- **Fork releases for Windows:** The fork has an automated upstream sync and release workflow that builds an unsigned Windows installer with its own update feed. Download the first fork install from [this fork's releases](https://github.com/wagner-deoliveira/t3code/releases); subsequent updates use that feed.

The installation links and commands elsewhere in this README install upstream T3 Code, not this fork.

### Named agents in chat

The fork also lets you choose a named agent in the web or desktop composer and talk to it directly. Selecting an agent applies its configured model and options.

Choose an agent:

![The agent menu listing Default, bb-8, and yoda](https://github.com/user-attachments/assets/ccb2d196-e11c-4021-98e6-d4969383a8ca)

Start a conversation with its model:

![The composer with yoda selected and its configured model](https://github.com/user-attachments/assets/c5250e11-85d7-4e43-a901-70082ea4853e)

### WebStorm plugin

Connect the plugin to a shared T3 Code server:

![The WebStorm plugin toolbar with a Connect button](https://raw.githubusercontent.com/wagner-deoliveira/t3code/38330d7748d0832bef3b3eb71be693cccc6d6801/apps/jetbrains/screenshots/connect.png)

Once connected, send an editor selection to the current thread:

![The connected WebStorm plugin toolbar with Send selection](https://raw.githubusercontent.com/wagner-deoliveira/t3code/38330d7748d0832bef3b3eb71be693cccc6d6801/apps/jetbrains/screenshots/shared-server.png)

## Install

### Desktop app

[Download T3 Code](https://t3.codes/download) for macOS, Windows, or Linux. See [package managers, WSL and AppImage](./docs/user/install.md#desktop-app).

### Command line

This installs the `t3` command. Run `t3` to start the server and open the web app.

```bash
curl -fsSL https://t3.codes/install.sh | sh
```

On Windows, in PowerShell:

```powershell
irm https://t3.codes/install.ps1 | iex
```

To try it once without an install, run `npx t3@latest`.

### Phone

Get the app from the [App Store](https://apps.apple.com/us/app/t3-code-remote-claude-more/id6787819824) or [Google Play](https://play.google.com/store/apps/details?id=com.t3tools.t3code). Then follow [remote access](./docs/user/remote-access.md) to connect it to your computer.

### Sign in to an agent

On the machine with your code, choose **Set up** on the Welcome page or open [Settings → Providers](./docs/user/install.md#providers). Sign in to one agent, open a folder and start a [new thread](./docs/user/thread-sidebar.md).

## Documentation

[All user guides](./docs/user/README.md#documentation-index) · [Permissions](./docs/user/permission-modes.md) · [Source control](./docs/user/source-control.md) · [Outside agents](./docs/user/outside-agents.md) · [FAQ](./docs/user/faq.md) · [Contributor docs](./docs/README.md#working-on-t3-code)

## Contributing

We have limited review capacity. Small, focused fixes are the most likely to be merged. Features need an approved discussion first.

- Read [CONTRIBUTING.md](./CONTRIBUTING.md) before you report a bug or open a pull request.
- Put feature requests in [Ideas](https://github.com/pingdotgg/t3code/discussions/categories/ideas).
- Build from source with the [development runbook](./docs/operations/00_development.md#first-checkout). The [architecture overview](./docs/internals/01_architecture.md) explains how it works.
- Get help in [Discord](https://discord.gg/jn4EGJjrvv).

## License

The source code in this repository is licensed under the [MIT License](./LICENSE).

## Trademarks and forks

The MIT license applies **only to the source code**. It does not grant any rights to T3 Tools, Inc.'s trademarks, branding, or trade dress, including the **T3 Code** name, wordmark, logos, and application icons.

If you fork, redistribute, or build on T3 Code's source code:

- **Use your own branding.** Replace the T3 Code name, wordmark, logos, and application icons in any public fork, redistributed build, website, package, or app store listing.
- **Be explicitly clear that your project is unofficial.** Do not use the T3 Code name, wordmark, logo, or branding in your own projects without making it unmistakably clear that your project is unofficial and not affiliated with or endorsed by T3 Tools, Inc.

Using our name, wordmark, logo, or branding in a way that suggests official status or affiliation is trademark infringement and unlawful. **Any project indicating or implying that it is an official version of T3 Code when it is not will be pursued to the full extent of the law.**

See [TRADEMARK.md](./TRADEMARK.md) for the full trademark and branding policy.
