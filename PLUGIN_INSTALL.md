# Install the Pallas plugin

Pallas brings its workflow and analysis Skills, project setup, and local advertising-analysis runtime to Codex, Claude Code and Antigravity. Use macOS or Windows 11 x64, Node.js 22 or newer, and a current version of your agent with plugin support. Python is prepared automatically when needed.

This guide installs from Pallas's public Git repository. It does not require access to the private development repository, an OpenAI API key, or an npm publisher account. Adding this source does not mean Pallas is listed in your agent's default public directory.

Windows compatibility is an Alpha preview in plugin 0.2.7 / runtime 0.2.0a9. Windows Server CI passed; Windows 11 machine, host and real OAuth acceptance remain pending. Windows 10, ARM64 and WSL/Linux setup are not supported. Use a private local drive, not network, redirected or junction paths. Windows defaults to `%LOCALAPPDATA%\Pallas` for managed runtimes; `PALLAS_DATA_HOME` can select another private local folder. macOS retains `~/.local/share/pallas`. Existing grants and user overrides are retained.

## 1. Install

### Codex

Run in your terminal:

```sh
codex plugin marketplace add Jieyi-Deng/Pallas-ads
codex plugin add pallas@pallas-ads
```

Start a new task in the project where you want to keep advertising data. You can also ask your agent:

> Install the Pallas plugin from https://github.com/Jieyi-Deng/Pallas-ads using PLUGIN_INSTALL.md, then use its setup Skill to prepare this project for Codex.

### Claude Code

In Claude Code, run:

```text
/plugin marketplace add Jieyi-Deng/Pallas-ads
/plugin install pallas@pallas-ads
```

Or use the terminal:

```sh
claude plugin marketplace add Jieyi-Deng/Pallas-ads
claude plugin install pallas@pallas-ads
```

Then use `/pallas:pallas-setup` in your intended project.

### Antigravity

Use Antigravity CLI (`agy`) with a local copy of this public distribution. If you already have a checkout, run the last three commands from the folder containing it. Installing again replaces the local plugin of the same name.

```sh
git clone --depth 1 https://github.com/Jieyi-Deng/Pallas-ads.git
agy plugin validate --strict ./Pallas-ads/plugins/pallas
agy plugin install ./Pallas-ads/plugins/pallas
agy plugin list --json
```

Open a separate advertising project in Antigravity and ask the agent to prepare it.

> Use the installed pallas-setup Skill to set up this workspace for Antigravity. Keep existing MCP servers. Do not connect any advertising accounts. Tell me how to verify the tools.

The setup Skill invokes `node PLUGIN_ROOT/scripts/pallas.mjs setup --client antigravity --project PROJECT` using the absolute installed plugin and workspace paths. It registers a single local server in `.agents/mcp_config.json`. Review the configuration and trust the workspace only if appropriate. Start a new conversation there and inspect `/mcp` in the CLI. The global `agy mcp list` command alone cannot confirm project discovery. Do not add a second global copy.

Try this in your new conversation.

> Use Pallas to preview this CSV. Show me the account, dates, currency and columns before you import any rows. After I approve them, explain why the cost per click changed and give me the local HTML report.

The native plugin provides six Skills, including setup. An npm workspace provides five project Skills and runs the installer separately.

Legacy host-managed Meta login is unavailable in Antigravity. The [authorization guide](AUTHORIZATION.md) covers browser access and its limits.

Choose either the native plugin or the [npm installation](INSTALL.md) for a project. Existing npm users should use the migration instructions below.

## 2. Prepare and activate your project

Tell your agent:

> Use the Pallas setup Skill to prepare this project. Verify the installed tools and Skills. Then help me authorize the media account I want to analyze.

The agent resolves the installed plugin path and runs its setup helper for your selected project. Setup may download Python and runtime dependencies. It stores analysis data in the project's `.pallas` directory, separately from the plugin cache. Confirm host project trust and requested permissions, then start a new task or reload the plugin.

Codex and Antigravity setup each create one project MCP entry with an explicit launcher and workspace path. The native plugin provides its Skills and setup helper. Claude Code uses the plugin's bundled MCP entry and the current project binding. Use separate project folders for separate clients or customers. Open the prepared project root when starting your agent.

Since plugin 0.2.0, Pallas includes **six Skills** (`pallas`, `pallas-setup`, `pallas-workflow`, `pallas-analysis`, `pallas-competitors`, `pallas-dashboard`) and **eleven Pallas tools**, including `pallas_command`. Older installations can have a smaller inventory and must update before using the unified commands. The helper's `doctor` command checks the binding and runtime; your agent must also verify that the tools load. A connected local Pallas server does not imply that a media account is authorized.

### Unified commands (command-capable builds)

Use `/pallas:pallas analysis` or `/pallas:pallas dashboard` in Claude Code. To enable bare
`/pallas analysis` and `/pallas dashboard`, ask setup to add the project command with
`--install-command`. It refuses to overwrite existing user commands and can be rolled back.
In Codex, select the installed Pallas Skill (`$pallas analysis` / `$pallas dashboard` where
supported); menu spelling depends on the host version. Project-local installs already include
the full `pallas` Skill. Use `help` or `status` to inspect capabilities without account reads.
If `pallas_command` is absent, this installation needs a command-capable plugin/runtime build;
reloading an older release alone cannot add the feature.

## 3. Authorize

> Connect the advertising platform I want to analyze. First explain whether the selected connection supports data reads, then guide me through browser authorization. If account reads are supported, list accessible accounts and let me select one before reading performance data.

Complete the platform's login and consent screens. Your agent uses the [authorization guide](AUTHORIZATION.md) and preserves existing connections.

Publisher-configured releases provide Google Desktop and Meta public application identities.
In any of the three agents, request a connection and complete browser login. You do not need
an application file, certificate, host Meta registration or `/mcp` command for browser consent. Existing host-owned Meta connections remain
separate and are retained. Meta's Pallas-owned data adapter is still pending, so its new login
does not yet enable account discovery or reports. Platform eligibility and real-account access
must be verified independently. If an older core build reports missing setup, contact
[support@pallas-ads.com](mailto:support@pallas-ads.com) for the publisher-configured release.

For uploaded CSV/XLSX analysis, skip media authorization.

## 4. Analyze

For an authorized connection with a supported data adapter:

> Use Pallas to analyze the last seven complete days for the account I selected. Confirm the reporting scope and data coverage, explain performance changes, and generate an HTML report with evidence and recommended next steps.

For an uploaded export:

> Preview this advertising export in Pallas. Show the account, dates, field mapping, currency, timezone, and missing data. After I confirm, import it and generate an HTML report.

Both paths use the same `pallas-analysis` report template. See [FILE_IMPORT.md](FILE_IMPORT.md) for file preparation. Imported evidence and reports remain in your local project; do not put them in the plugin repository.

## 5. Repeat or schedule

After a successful analysis, ask your host agent to schedule checks if it supports scheduling. Confirm timezone, account, date window and notification preferences. Each run must open the same prepared project, load Pallas, retrieve fresh data, and report expired authorization or retrieval failures. File-based checks require updated exports. Pallas itself does not run a scheduler, and installation creates no scheduled jobs.

## Existing npm projects

Close active Pallas tasks first. Ask the setup Skill to migrate the selected project. The helper initially stops when it detects an old project entry or copied Skills; `setup --migrate` backs up the configuration and Skills, then switches the entry while keeping `.pallas` data and unrelated MCP settings.

Customized MCP configurations need review before migration. OAuth credentials are not copied. Backups are under `.pallas/plugin-backups`; rollback restores the last configuration change and refuses to overwrite later edits. The old npm runtime can remain for recovery. Do not run the npm updater on a migrated project, because it recreates the old project Skills.

## Update

Codex:

```sh
codex plugin marketplace upgrade pallas-ads
codex plugin add pallas@pallas-ads
```

Claude Code:

```sh
claude plugin marketplace update pallas-ads
claude plugin update pallas@pallas-ads
```

For Antigravity, close current Pallas tasks, update the public checkout with `git pull --ff-only` from its root, review `agy plugin validate --strict ./plugins/pallas` and run `agy plugin install ./plugins/pallas` again. Then rerun setup for each bound workspace. This keeps that project's data and selects the installed runtime.

For Codex and Claude Code, close existing Pallas tasks, update through your host, and ask the setup Skill to prepare each project again before starting a new task. This refreshes the project entry and selects the runtime shipped with the plugin. Previous runtimes and analysis data remain available for recovery. Use the same installation scope when updating a project-scoped Claude plugin.

## Diagnose, deactivate, or recover

Ask the setup Skill to run the appropriate helper operation. The agent resolves `PLUGIN_ROOT` from the installed Skill; it is a placeholder below, not a path to copy literally:

```sh
node PLUGIN_ROOT/scripts/pallas.mjs doctor --project /path/to/project
node PLUGIN_ROOT/scripts/pallas.mjs rollback --project /path/to/project
node PLUGIN_ROOT/scripts/pallas.mjs deactivate --project /path/to/project
```

Before disabling or uninstalling in Codex or Antigravity, **deactivate each prepared project** to remove its generated MCP entry. Then disable/uninstall in the host and reload. Claude Code removes the bundled Pallas MCP entry when its plugin is disabled. Uninstalling Pallas does not delete imported data, reports or managed runtimes, and does not revoke media consent. Disconnect media separately in the host/platform when desired.

A busy result means another operation holds the project lock. Let it finish. If the previous process crashed, inspect `.pallas/plugin.lock/owner.json` and confirm that its PID is no longer running before removing that lock directory. Startup and tool discovery can coexist across sessions; data operations are serialized. Run scheduled jobs in the prepared project without concurrent setup or migration.

For other needs, contact [support@pallas-ads.com](mailto:support@pallas-ads.com). Share errors and client versions, never passwords, access tokens, API keys or advertising data you did not intend to disclose.

## Windows paths and recovery

In PowerShell, quote full paths and run Node explicitly, for example:

```powershell
node "C:\plugin-cache\pallas\scripts\pallas.mjs" setup --client codex --project "C:\Users\Person\Pallas Project"
node "C:\plugin-cache\pallas\scripts\pallas.mjs" doctor --project "C:\Users\Person\Pallas Project"
```

Resolve the real plugin root from the installed setup Skill; these paths are examples. No administrator access, shell-profile edits or certificate installation are needed for the normal browser-login route. Close Pallas sessions before updating or rolling back. After a forced process termination, inspect the recorded PID before removing a stale project lock. Windows files inherit the project's directory ACL: keep projects in a private user directory. Analysis data are not encrypted by Pallas.

Legacy Meta host hooks and the macOS localhost-certificate route are not supported on Windows. The publisher-configured Google/Meta browser flows use the same protocols and Skills; Windows Credential Manager replaces Keychain. Host plugin availability, reload behavior, menus and browser consent must be checked on the actual Windows host version.
