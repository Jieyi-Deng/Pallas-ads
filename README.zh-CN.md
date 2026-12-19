<p align="center">
  <a href="https://pallas-ads.com/"><img src="https://raw.githubusercontent.com/Jieyi-Deng/Pallas-ads/main/assets/pallas-logo.png" width="96" height="96" alt="Pallas 品牌标志"></a>
</p>

# Pallas

**在你自己的 Agent 中，完成广告数据分析。**

[English](README.md) | **简体中文** · [产品官网](https://pallas-ads.com/) · [npm](https://www.npmjs.com/package/pallas-ads)

Pallas 将广告数据分析带入 Codex、Claude Code 和 Antigravity。通过受支持的连接读取广告数据，或提供 Meta、Google Ads、TikTok Ads 的广告导出文件，并使用自然语言提出分析需求。Pallas 检查数据、计算效果指标，并生成可追溯到来源的分析报告。

访问 **[pallas-ads.com](https://pallas-ads.com/)**，了解产品与广告分析方法。

## 从广告数据到行动建议

- **了解投放表现。** 在明确的账户和日期范围内，查看花费、展示、点击及效率指标。
- **解释指标变化。** 分析广告系列构成与指标变化的算术原因；证据不足的业务解释会标明为待验证假设。
- **交付可回看的报告。** 报告包含账户与期间总结、变化拆解，以及主要发现和后续建议。
- **在 Agent 中持续沟通。** `pallas` 统一入口将分析与持久看板请求交给对应 Skill，并使用经过校验的报告模板。

报告会跟随用户请求的语言：中文请求生成中文报告，其他语言目前生成英文报告。这适用于分析报告、广告看板和竞品研究。如果在请求中明确指定报告语言，则优先采用该要求，但仍只在中文和英文两种报告语言之间映射。后台刷新看板时，会保留之前保存的语言。

## 1. 安装

你需要 **macOS 或 Windows 11 x64、Node.js 22 或更高版本，以及支持插件的 Codex、Claude Code 或 Antigravity**。Windows 为 Alpha 预览适配：Windows Server CI 已通过，Windows 11 桌面实机、真实宿主会话和真实 OAuth 仍待验收。Windows 10、ARM64 与 WSL/Linux 安装不在本版本范围内。

直接告诉 Agent：

> 请按照 https://github.com/Jieyi-Deng/Pallas-ads 中的 PLUGIN_INSTALL.md 安装 Pallas 插件，然后用它的 setup Skill 为当前项目完成初始化。

也可以直接添加插件源并安装：

**Codex 终端**

```sh
codex plugin marketplace add Jieyi-Deng/Pallas-ads
codex plugin add pallas@pallas-ads
```

**Claude Code**

```text
/plugin marketplace add Jieyi-Deng/Pallas-ads
/plugin install pallas@pallas-ads
```

**Antigravity**

在本机使用 [Antigravity CLI](https://antigravity.google/docs/plugins/) 安装。已有发行仓库时，直接在其上级目录运行后两行。安装后请在单独的广告项目中运行安装助手，选择 `antigravity`，核实工作区配置，再开始新会话。

```sh
git clone --depth 1 https://github.com/Jieyi-Deng/Pallas-ads.git
agy plugin validate --strict ./Pallas-ads/plugins/pallas
agy plugin install ./Pallas-ads/plugins/pallas
```

安装与旧项目迁移见[插件指南](PLUGIN_INSTALL.md)。使用项目安装方式的用户仍可通过 [npm 安装器](NPM_INSTALLER.md)运行 `npx pallas-ads install`。

## 2. 在 Agent 中激活

打开目标项目，让 `pallas-setup` Skill 完成初始化。确认项目信任及所需权限，然后重新加载或开始新任务。

> 请为当前项目初始化 Pallas，检查它的 11 个工具与 6 个 Skills 是否可用，包括 Pallas 命令和看板 Skill，然后帮我准备需要连接的媒体账户。

初始化操作会准备运行环境并将 Pallas 绑定到当前项目。媒体账户授权是后续的独立步骤。

## 3. 授权媒体账户

告诉 Agent 你要分析的媒体平台：

> 请帮我连接需要分析的广告平台。先说明当前连接路线是否支持读取数据，再引导我完成浏览器授权。只有支持账户读取时，才列出可访问的广告账户，让我选择后再读取效果数据。

Google Ads 和 TikTok Ads 可在授权及平台权限允许后发现账户并读取支持的数据。Google 生产数据验证仍待完成。**Pallas 自有 Meta 连接目前只支持登录授权，尚不支持账户发现和报告取数。** 已有的宿主管理 Meta 连接是独立兼容路线，其证据报告仍有覆盖和对账限制。Meta 广告导出文件也可以直接用于分析。

对于支持读取数据的连接，在媒体平台页面完成登录与同意授权，再回到 Agent 选择账户。如果需要补充连接配置或账户访问权限，请按[媒体授权指南](AUTHORIZATION.md)操作，或联系 [support@pallas-ads.com](mailto:support@pallas-ads.com)。

如果只分析上传的广告导出文件，可以跳过账户授权，使用下一步的文件分析方式。

## 4. 分析你的数据

选择读取已连接的广告账户，或上传广告导出文件。

在 Claude Code 中使用 `/pallas:pallas analysis` 或 `/pallas:pallas dashboard`。如果更习惯使用 `/pallas analysis` 和 `/pallas dashboard`，可以让 setup 为当前项目添加命令别名。在 Codex 中，选择已安装的 `pallas` Skill，或在宿主支持时使用 `$pallas analysis` / `$pallas dashboard`。设置与示例见[命令指南](PALLAS_COMMAND.md)。

### 直接读取广告账户

> 请用 Pallas 读取刚才授权的广告账户最近七个完整自然日的效果数据。先确认账户、报告日期、币种、时区和可用数据，再分析投放表现及变化，说明判断依据，并生成包含后续建议的 HTML 报告。

Agent 会通过已配置的媒体连接获取数据，并在得出结论前说明数据覆盖情况。你可以在同一对话中继续追问账户表现和报告内容。

### 上传广告导出文件

如果 Agent 支持本地文件附件，可直接附加 CSV 或 XLSX 广告导出文件，或提供文件的本地路径：

> 请用 Pallas 分析我上传的广告导出文件。先展示账户、日期范围、字段映射、币种、时区和缺失数据；我确认后再导入，生成包含投放表现、变化拆解和后续建议的报告。完成后给我 HTML 报告链接。

Pallas 会在保存导入前先预览数据的解释方式。你确认数据含义后，Agent 会交付报告并解释主要发现。导出准备方式见[广告文件指南](FILE_IMPORT.md)。

### 保留并更新广告看板

> 请用 Pallas 为我选定的账户或已确认文件创建看板，将历史保存在当前项目，展示可用的投放与素材明细，并给我 HTML 链接。后续更新沿用同一个看板，说明缺失或过期的数据来源。

看板会保留已有日期并更新选定来源。文件来源需要提供新导出才能更新；缺失的转化和素材明细保持不可用。更新看板不会自动创建定时任务。

## 5. 设置定时巡检

完成一次分析后，如果你的 Agent 提供定时任务功能，可以在同一个 Pallas 项目中安排重复巡检：

> 请帮我为刚才分析的广告账户设置每天上午 9 点的巡检。先与我确认时区、账户、报告期间和通知偏好。每次运行时使用 Pallas 读取最新数据，总结表现变化并保存报告；如果授权失效或取数失败，请明确报告。

由 Agent 管理定时调度，Pallas 负责分析。请确认定时任务能够访问项目、运行环境和已授权连接，并保持所需电脑或执行环境可用。基于文件的巡检需要在运行前提供更新后的导出文件；重复读取已保存的文件不会获取账户的新数据。

## 更新 Pallas

通过 Agent 的插件管理器更新，再为每个 Pallas 项目运行 setup Skill，随后开始新任务。详见[插件更新与恢复](PLUGIN_INSTALL.md#update)。

仍使用 npm 安装方式的项目，请使用 [npm 更新命令](NPM_INSTALLER.md)。当前检出代码的组件版本见 [release.json](release.json)，registry 可用版本见 [npm 包页面](https://www.npmjs.com/package/pallas-ads)；两个渠道可能在不同时间更新。历史版本见 [Releases](https://github.com/Jieyi-Deng/Pallas-ads/releases)。

本次新增 Antigravity 原生插件和项目安装。请使用[安装说明](PLUGIN_INSTALL.md#antigravity)核对项目工具和报告。Windows 11 实机验收仍待完成。

## 数据处理

Pallas 在本地工作区保存导入证据和报告，不采集遥测数据。你选择的 Agent 会按其自身的数据政策处理工具结果；连接媒体时，请求会发送至对应平台。Pallas 分析广告表现，不修改广告投放。

## 联系支持

如有使用问题、连接配置或其他需要，请联系 **[support@pallas-ads.com](mailto:support@pallas-ads.com)**。反馈可复现的问题时，可参考[反馈指南](FEEDBACK.md)。

[许可证](LICENSE) · [NOTICE](NOTICE) · [商标说明](TRADEMARKS.md)
