<!-- source-sha256: 1a710c462b05b30683a942d5459c49ca907e333beb1240f0e82d1d74d221e9f2 -->
> 本页面为机器翻译，可能存在错误。以英文页面为准：[README.md](README.md)

# aGoldenDiagnose

一款适用于 Windows 和 Linux 的应用，它可以监控您的游戏、电脑和互联网连接，并将所有崩溃或掉线信息收集到一个您可以阅读的报告中。

它是免费且开源的：此仓库中的代码就是构建下载文件的代码，因此任何人都可以检查它在运行之前的功能。

> [!WARNING]
> **如果使用不当，这可能会改变 Windows 或您的互联网连接的行为。** 它的大部分功能只是读取，
> 但 **⚡ 为我…** 按钮会更改 Windows 设置（网络卡的设置），并且可以为游戏启用崩溃转储。每个网络修复都有一个 **撤销** 按钮。一次使用一个修复，如果情况变得更糟，请按 **撤销**。

## 特别感谢

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 人工智能，测试与创意
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人工智能，测试与创意
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人工智能，测试与创意
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人工智能，测试与创意

## 预览

| 您的游戏 | 崩溃报告 |
|---|---|
| [![游戏选项卡](screenshots/games.png)](screenshots/games.png) | [![崩溃报告：发生了什么、可以尝试什么、可撤销的修复、证据](screenshots/report.png)](screenshots/report.png) |
| **所有报告：崩溃历史、模式、列表** | **PC 和互联网（在开启“监控我的 PC”和“监控我的互联网”的情况下）** |
| [![所有报告](screenshots/reports-all.png)](screenshots/reports-all.png) | [![电脑选项卡](screenshots/pc.png)](screenshots/pc.png) |
| **设置（一切从这里开始）** | **检查更新** |
| [![设置选项卡](screenshots/settings.png)](screenshots/settings.png) | [![更新界面](screenshots/update.png)](screenshots/update.png) |

| 选择游戏：搜索 Steam | 选择游戏：搜索 PCGamingWiki |
|---|---|
| [![Which game is this? after Search Steam](screenshots/chooser-steam.png)](screenshots/chooser-steam.png) | [![Which game is this? after Search PCGamingWiki](screenshots/chooser-pcgamingwiki.png)](screenshots/chooser-pcgamingwiki.png) |

这些图片中的游戏和 PC 都是为了示例而虚构的。

## 它能做什么

- **游戏崩溃。** 您选择要监控的游戏。当其中一个游戏自行关闭、冻结或以错误退出时，该应用程序会收集该游戏的日志文件和崩溃转储以及系统在该时刻记录的内容，生成一份报告，并将可能的原因放在顶部。可以将报告导出为 .zip 文件发送给可以提供帮助的人。
- **PC 和互联网监控。** 处理器、内存、显卡、驱动器和连接，实时显示。当出现问题时（内存几乎已满、显卡过热、连接中断），会记录下时间和信息。
- **健康检查。** 检查通常导致问题的因素：系统日志中的错误、可用空间、驱动程序、内存。
- **模式。** “报告”选项卡还会一起查看报告：同一个游戏反复失败、不同游戏的崩溃中出现相同的驱动程序文件，或者多个游戏在彼此相隔几分钟内失败（这表明问题出在 PC 上，而不是游戏）。
- **从网络获取修复方案。** 报告中包含按钮，可以搜索与该游戏和该错误相关的网络信息。
- **共享报告。** 导出为 .zip 文件；您可以选择在 .zip 文件的每个文件中用星号替换您的用户名和 PC 名称（保存在您 PC 上的报告不会更改）。
- **在 Discord 上寻求帮助。** **复制到 Discord** 将报告的简短版本复制到剪贴板（隐藏您的用户名和 PC 名称），以便粘贴。
- **崩溃历史记录。** “报告”选项卡显示最近哪些游戏出现问题最多，以及对于某个游戏：数量、过去 7 天和 30 天的数量、通常运行多长时间才会失败、问题类型以及过去 12 周的每周条形图。
- **您可以撤销的修复方案** (Windows)。 在报告中，您可以一次尝试一个更改，并进行搜索。仅针对该游戏：关闭全屏优化、使用高性能显卡、以管理员身份运行（授予游戏对您 PC 的完全访问权限，Windows 每次启动时都会询问，并且某些游戏或反作弊程序拒绝以这种方式运行）、游戏执行自己的高 DPI 缩放、关闭 Auto HDR、关闭窗口游戏的优化、Windows 8 或 Windows 7 兼容模式。对于所有游戏：关闭 Xbox Game Bar 的后台录制、关闭其捕获、不再让控制器的 Xbox 按钮打开它、关闭游戏模式、关闭窗口游戏的变量刷新率以及 Windows 的高性能电源计划。在按下 **启用** 之前，不会进行任何更改；**撤销** 将恢复之前的内容，而“危险区域”中的“重置”和“卸载”将首先撤销所有内容。应用程序启用的每个修复方案都会显示过去 7 天和此后的问题报告，统计来自您 PC 上的报告，并首先列出有帮助的报告。
- **在窗口中启动游戏。** 对于基于 Unity、Unreal Engine 或 Source 构建的游戏，报告会显示启动该游戏并在窗口或无边框模式下运行的启动选项，以便粘贴到其启动器中。该应用程序会从游戏旁边的文件中识别引擎；它本身不会更改任何内容。
- **已知问题和游戏补丁。** 在报告中，每个站点都有一个按钮，仅在您按下它时才会询问：[PCGamingWiki](https://www.pcgamingwiki.com)（游戏修复章节的标题，每个标题都会打开维基）、Steam（游戏的最新新闻和补丁说明；指向问题发生前 3 天的补丁）、以及在 Linux 上 [ProtonDB](https://www.protondb.com) 和 [Are We Anti-Cheat Yet](https://areweanticheatyet.com)。 在它们下方，**更多尝试方案**：应用程序自己的修复列表，**检查新修复方案** 会从此页面更新，而无需更新应用程序。
- **不是正确的游戏？自行选择。** 该应用程序会从其程序的详细信息中识别游戏，这可能是另一个版本的名称。 在某个游戏上，**选择游戏…** 或在报告上，**不是正确的游戏？** 会设置其名称，如果需要，还可以设置它是哪个游戏：**搜索 Steam** 和 **搜索 PCGamingWiki**（每个站点仅在您按下它时）会列出与您键入的名称匹配的项目，或者您可以粘贴游戏的 Steam 链接或编号。 该名称用于该游戏的报告和搜索，Steam 编号用于补丁说明，PCGamingWiki 页面用于报告中的按钮。
- **报告中的快速修复方案。** **验证游戏文件** 要求游戏的启动器检查其文件：Steam 会自行检查，Epic Games Launcher 会打开其自身的验证，GOG Galaxy 会打开游戏的页面，对于 Battle.net、EA 应用程序、Ubisoft Connect 和 Xbox 应用程序，它会说明其修复程序的位置；**清除着色器缓存…** 会清除图形驱动程序的着色器缓存和游戏的 Steam 缓存，并在显示其大小之后。 它们会自行重建。
- **驱动程序更改。** “报告”选项卡会指出问题是否在更新图形驱动程序或系统后开始出现。
- **深入研究互联网中断。** 中断后，该应用程序会读取网络适配器的名称、驱动程序和设置，并说明您应该尝试什么。 **…为我** 按钮会为您更改卡的一个设置（Windows 会首先询问），而 **撤销** 会将其恢复。 **中断报告** 会列出每次中断的时间和持续时间，以便发送给您的提供商。
- **您所做的更改。** 记录您自己所做的更改（例如“新的 Cat 6 电缆”），以及应用程序为您做的更改，并显示每次更改之前和之后的每日中断次数，以便您查看它是否有帮助。
- **使用 AI 解释（可选）。** 报告或问题可以通过您在“设置”→“AI”中选择的 AI 进行解释，始终使用您自己的密钥：Claude、OpenRouter（标记为免费的模型）、任何兼容 OpenAI 的服务，或您 PC 上的本地 AI 模型。 **询问它** 会获取有关 PC 选项卡上一个问题的提问。 **单独解释每个报告** 会在您第一次打开崩溃报告时对其进行解释。 所有这些都处于关闭状态，直到您设置它们。
- **AI 保持隐蔽，直到您需要它。** “设置”→“AI”→ **显示 AI 功能** 默认关闭：直到您打开它，应用程序中的任何地方都不会显示有关 AI 的信息（没有“解释”或“询问”按钮，没有 AI 设置），每个 AI 设置都处于关闭状态，并且任何内容都不会发送到 AI。 再次关闭它也会关闭其 AI 设置。
- **长列表保持整洁。** 任何可以变长的列表都有一个搜索框，并且任何堆积的内容都可以被驳回、隐藏或存档。
- **“由…制作”链接（默认关闭）。** 一个复选框 **添加“由…制作”链接** 位于报告上的 **复制摘要** 和 **复制到 Discord** 旁边。 如果选中，复制的文本将以空行结尾，并附加 `Made with aGoldenDiagnose · github.com/SirGoldenTaco/agoldendiagnose-app`。 不会添加其他任何内容或发送任何内容；该应用程序会记住您在此 PC 上的选择。
- **您选择的更新。** **检查更新** 位于顶部。 该应用程序不会自行检查，除非您打开 **设置 → 应用程序启动时检查更新**（默认关闭）。 当有新版本可用时，该按钮会变为 **更新到 v…**。 **设置 → 更新** 还具有 **强制更新**，即使您已经拥有该版本，它也会重新安装最新版本（当更新卡住时很有用）。 **设置 → 更新 → 在我按下检查更新时立即安装**（默认关闭）：打开时，您启动的检查会直接进入找到的版本 **同意并更新** 屏幕；关闭时，它只会显示找到的内容并等待 **更新到 v…**。
- **您的外观。** 深色、浅色或 AMOLED 主题、文本大小以及最小化或关闭到托盘。
- **启动设置。** 第一次打开它（以及更新后一次），一个简短的设置会逐个屏幕地浏览每个设置，直到您打开它们。 **跳过启动设置** 会将所有内容保持关闭状态；**设置 → 启动设置 → 再次运行启动设置** 会再次运行它。
- **退出前询问**（默认关闭）：X 和 **退出** 会首先询问。 该问题有一个 **不再询问** 复选框：选中它并按下 **退出** 会再次关闭此设置。
- **设置 → 危险区域**（折叠直到您打开它）：**重置应用程序**、**卸载** 和 **卸载并删除其设置**。 每个按钮必须按 3 次，然后应用程序会再次询问并显示将删除的内容。 您使用它保存的文件将保留。

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 种语言：英语、法语（手工翻译）、西班牙语、德语、巴西葡萄牙语、意大利语、荷兰语、
波兰语、俄语、乌克兰语、土耳其语、日语、韩语、简体中文和繁體中文。其他 13 种语言使用本地 AI
模型翻译，然后进行了检查：少数几行可能仍然是英文或读起来有些生硬。欢迎提交更正（打开 issue）。

首次设置会首先询问（与 Windows 或语言相同）。**设置 → 语言** 随时可以更改：一个可以
折叠的菜单，带有一个搜索框（通过语言的名称、英文名称或代码）。所有文本都在应用程序本身中
(`web/lang/`)：没有在线翻译任何内容，也没有下载任何内容。崩溃报告、副本和 AI 回答遵循
语言；游戏日志和 Windows 自身的讯息保持不变。

## 下载并运行

在两个系统上，一切都**默认关闭**：第一次打开时，**设置**中的每个开关都是关闭的，包括监控您的电脑、互联网和游戏、通知、随 Windows 启动、保持运行、托盘选项、AI 选项和**在应用程序打开时检查更新**。（少数是值的设置，比如内存何时被认为几乎已满，会从一个合理的值开始，但除非您打开监控，否则不会执行任何操作。）打开**设置**并打开您想要的功能。

**Windows 10 和 11 (64 位)**

1. 从[最新发布版](../../releases/latest) 获取 **aGoldenDiagnose.exe**。
2. 从您喜欢的任何文件夹（下载、桌面、USB 密钥…）运行它。无需安装任何东西，您可以稍后将 .exe 移动到其他位置：它仍然可以工作。

无论 .exe 位于何处，应用程序保存的所有内容都位于一个文件夹中，`C:\Users\<you>\aGolden\aGoldenDiagnose`：
其设置在 `Settings` 中，其报告在 `Files` 中（除非您在设置中选择另一个文件夹）。没有辅助程序：从 2.0 版本开始，应用程序会直接向 Windows 请求（早期版本的 `bin\agd-helper.exe` 在 2.0 或更高版本启动时会被删除）。 （该应用程序本身，就像使用 Electron 构建的任何单文件应用程序一样，每次打开时都会将其程序文件解压缩到 ` %LOCALAPPDATA%\Temp\aGoldenDiagnose`；您的任何内容都不会保存在那里。）

从早期版本更新会将其设置从 `%APPDATA%\aGoldenDiagnose` 移动到该文件夹（只有在检查复制后才会删除旧文件夹）。您的设置和报告将被保留。（旧版本（1.78 到 1.118）通过发布页面上的 `aGoldenDiagnose-windows.zip` 更新到单个 .exe；该 zip 包含 .exe 和一个无害的占位符文件 `agd-helper.exe`（几段文字，不是程序），并且单个 .exe 在首次运行时会清理旧文件夹。使用版本 1.119 到 1.146 更新的副本旁边可能仍然有一个 `resources` 文件夹，其中包含 `app.asar` 和 `elevate.exe`：没有任何程序使用它们，请手动删除该文件夹。新的下载永远不需要 zip。）

或者从 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 安装它，它会安装和更新 Windows 上的 aGolden 应用程序（它将 aGoldenDiagnose.exe 放在 `C:\Users\<you>\aGolden\aGoldenDiagnose`；您的设置和报告将被保留）。它仅在您按下**检查更新**时显示它找到的内容，并且在您按下**更新**之前不会安装任何内容。

Windows 首次运行可能会显示“Windows 保护您的电脑”，因为该文件没有付费签名。选择 **了解更多 → 仍然运行**。

**它与 Windows 的交互方式（无需辅助程序）。** aGoldenDiagnose 从 Windows 获取所需的一切都由应用程序本身通过其自身代码，通过 Windows 自身的函数（任务管理器和事件查看器使用的函数）请求，并借助小型开源库 [koffi](https://koffi.dev)（MIT 许可），该库允许应用程序调用这些函数。没有其他程序被写入磁盘或运行。这段代码是 [`desktop/win-reader.js`](desktop/win-reader.js)，一个您可以阅读的文件；它作为应用程序自身 .exe 的第二个副本运行，由应用程序启动。

- **它能做什么：** 它像任务管理器一样从外部监视游戏（是否正在运行，使用了多少处理器、内存和显卡，其窗口是否响应，如何结束），读取 Windows 关于崩溃的事件日志，找到并复制游戏的日志和崩溃文件到报告中，读取温度和网卡的 PC 选项卡的状态，读取**检查我的电脑**查看的内容（驱动器、内存、Windows 更新、Windows 安全、电源计划、网卡设置及其在事件日志中的条目，以及对于游戏：是否安装了 Microsoft Visual C++ 运行时和较旧的 DirectX 文件，图形驱动程序的超时设置、GPU 调度、内存完整性、游戏模式和游戏栏的后台录制，从注册表中读取，当 Windows 允许读取时，在 C:\Windows\Minidump 中每个蓝屏转储顶部的停止代码，以及过去 60 天内程序、驱动程序和 Windows 更新的安装日期，以显示崩溃开始前发生了什么变化；询问它（Claude）仅获取数量，从不获取名称。报告列出了过去 60 天内安装的程序和更新：在分享之前请检查它），并在您按下按钮时打开 Windows 自己的工具（设备管理器等）。
- **什么能让它做任何事情：** 只有 aGoldenDiagnose。该应用程序启动它并通过其私有管道（其标准输入）与其通信；没有其他程序可以写入该管道，并且它不打开任何网络端口、命名管道或文件来接收命令。
- **它绝不会做什么：** 它不会将任何内容注入游戏或读取其内存，不下载任何内容也不将任何内容发送到任何地方。它启动的唯一程序是 NVIDIA 自己的 `nvidia-smi`（如果您的设备有显卡，则用于显卡的温度），您按下按钮时的 Windows 工具，Windows PowerShell 用于以下情况，以及如果**保持活动**处于开启状态，则再次启动 aGoldenDiagnose 本身（并且仅启动一个其自身详细信息表明是 aGoldenDiagnose 的文件）。
- **强制关闭**（当您打开第二个副本而一个已经打开时提供）：如果打开的副本以管理员身份运行并且 Windows 拒绝关闭它，则会弹出一个窗口询问。只有在您点击**是**后，该应用程序才会启动 Windows PowerShell 一次，没有窗口，以请求 Windows 的管理员权限（Windows 会显示其问题）并关闭该副本；不会运行其他任何程序。**否**将一切保持原样。
- **Windows PowerShell 的使用位置**（Windows 自己的，隐藏的，绝不在计时器后台运行）：当您按下**检查我的电脑**、打开网卡页面或报告检查游戏需要的内容时（读取 Windows 的管理数据：驱动器健康状况、内存、Windows 更新、Windows 安全、网卡设置）；在请求管理员权限的两个步骤中，仅在您按下它们之后（Windows 每次都会先询问）：**深度检查（以管理员身份）**和网卡的**⚡ 为我…**按钮（及其**撤销**）；以及当您为某个游戏启用或禁用 Windows 崩溃转储时，它会通过 Windows 的 `reg.exe` 以管理员身份写入 Windows 自己的设置（Windows 会先询问），仅使用纯游戏名称和文件夹。

**Linux (64-bit)**

1. 从 [latest release](../../releases/latest) 获取 **aGoldenDiagnose.AppImage**。
2. 使其可执行并启动：右键单击它 → 属性 → “允许将文件作为程序执行”，或者在终端中 `chmod +x aGoldenDiagnose.AppImage` 然后 `./aGoldenDiagnose.AppImage`。无需安装任何东西。

如果无法启动，您的系统可能缺少 AppImages 使用的 FUSE 2（在 Ubuntu 22.04 及更高版本上：`sudo apt install libfuse2`，或在 24.04 上使用 `libfuse2t64`）。它本身永远不会要求管理员权限。

## 仅以管理员身份有效

所有功能均可在没有管理员权限的情况下工作。 以管理员身份（右键单击 → 以管理员身份运行，或 aGoldenHub 卡片上的 **以管理员身份运行** 切换），aGoldenDiagnose 会执行以下操作，而无需 Windows 每次都询问（如果没有，Windows 自己的提示会先询问，每次都询问）：

- 开启或关闭游戏的 **崩溃转储**。
- 检查 **驱动器健康状况**（磨损、温度、错误）。
- 网络卡的 **⚡ … 为我** 修复（及其 **撤销**）。

## 它在您的电脑上触及的内容

**Windows**

| | |
|---|---|
| **读取内容** | 正在运行的程序列表（用于检测被监视的游戏的启动和关闭）、游戏监视文件夹中的日志和崩溃转储文件、Windows 事件日志以及硬件读数（处理器、内存、显卡、驱动器及其温度传感器、网络适配器，以及网络适配器在断网后的驱动程序和节能设置，全部为只读）。 |
| **写入内容** | 所有内容都保存在一个文件夹中，`C:\Users\<you>\aGolden\aGoldenDiagnose`：其报告和日志位于 `Files`（或 `Documents\aGolden\aGoldenDiagnose\Files` 或 `Documents\aGoldenDiagnose`，如果早期版本已经将它们保存在那里：不会自行移动任何内容）、其设置位于 `Settings`（从 `%APPDATA%\aGoldenDiagnose` 移动而来）、您的 Claude 密钥（如果添加了密钥）已加密并存储在 `Settings\vault.json` 中，绝不会以明文形式存储，以及您导出的 .zip 报告或保存的 .txt 故障报告，位于 `Exports` 文件夹中的报告旁边（或 `Downloads\aGoldenDiagnose`，如果该文件夹仍包含文件）。 当您按下 **更新** 或 **强制更新** 时，它会下载新版本并用其替换自身的 .exe 文件。 在 **监视我的电脑** 开启时，它还会将最后两分钟的读数（处理器、显卡和内存使用情况及温度，以及最多 5 个最繁忙的程序名称）保存在其设置文件夹中的 `last-readings.json` 文件中，以便在重启后解释意外关机；关闭 **监视我的电脑** 会删除该文件。 除此之外，不会有任何其他写入。 |
| **aGoldenHub 的说明** | 仅当您使用 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 并在其打开时单击此应用程序，而 Windows 不允许 Hub 提升窗口时（应用程序位于托盘中）：Hub 会将 `C:\Users\<you>\aGolden\aGoldenDiagnose\Settings\raise.txt` 写入到设置文件夹中，其中包含时间戳和任何其他内容。 应用程序大约每两秒检查一次该文件，删除它并将窗口置于最前面。 如果应用程序在约一秒钟后仍未获取该文件，Hub 会自行删除它；应用程序在启动时也会删除残留文件。 不会从该说明中读取任何内容，也不会将任何内容发送到在线服务器。 `quit.txt` 的工作方式相同：aGoldenHub 在更新或关闭应用程序之前将其留下，而此应用程序的第二个副本在您选择 **强制关闭并打开此副本** 时将其留下；打开的副本会删除它并以正常方式退出。 |
| **对 Windows 的更改** | 没有，除非您按下 **开启** 按钮，位于 **可撤销的修复**（如下）中，或者开启 **开机启动** 或 **保持运行**，这将把应用程序添加到您登录时启动的程序中（正常的 Windows 方式，没有计划任务或服务）。 关闭它们会将其删除。 开启 **保持运行** 后，应用程序及其小型辅助程序会在其中一个程序被终止时相互重启。 如果您使用它，**崩溃转储…** 按钮会要求 Windows（一次，并显示管理员提示）为该游戏保留一个小型崩溃转储；再次按下它会关闭该功能。 如果您按下 **… 为我** 按钮（两次）并同意 Windows 的管理员提示，位于断网后的选项中，它会将您的网络适配器的一个设置更改为该适配器本身列出的选项之一；**撤销** 按钮，位于 **您更改的内容** 中，会将设置恢复到原始状态。 **PC 选项卡上的 Windows 快捷方式** 仅打开 Windows 自身的工具（例如设备管理器）；它们本身不会更改任何内容。 |
| **管理员权限** | 不需要。 只有可选的 **深度检查（以管理员身份）** 和 **崩溃转储…** 按钮会要求管理员权限，并且仅在您按下它们时才会要求一次。 |
| **游戏文件** | 绝不会更改。 它仅读取日志和崩溃转储。 它不会触碰游戏的内存或反作弊系统。 **验证游戏文件** 仅要求游戏的启动器检查它们（启动器执行检查）。 游戏来自哪个启动器是从启动器自身保存的文件中读取的（Epic 的安装清单位于 `C:\ProgramData\Epic`，GOG 游戏的 `goggame-<id>.info`、`.build.info`、`__Installer`、`uplay_install.state`，XboxGames / WindowsApps 文件夹）。 |
| **可撤销的修复** | 仅当您按下报告中的 **开启** 按钮时，并且仅在您自己的 Windows 设置中（HKCU，没有管理员权限）：`HKCU\Software\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\Layers`（该游戏 .exe 行中的一个单词：关闭全屏优化、以管理员身份运行、游戏的高 DPI 缩放、Windows 8 或 7 兼容模式）、`HKCU\Software\Microsoft\DirectX\UserGpuPreferences`（该游戏 .exe 行中的一个设置：高性能显卡、关闭 Auto HDR、关闭窗口游戏优化；以及其 `DirectXUserGlobalSettings` 行中，关闭所有游戏的变量刷新率）、`HKCU\System\GameConfigStore` → `GameDVR_Enabled` = 0（游戏栏的后台录制）、`HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR` → `AppCaptureEnabled` = 0（游戏栏的捕获）、`HKCU\Software\Microsoft\GameBar` → `UseNexusForGameBarEnabled` = 0 和 `AutoGameModeEnabled` = 0（Xbox 按钮、游戏模式），以及正在使用的电源计划（应用程序运行 Windows 自身的 `powercfg.exe` 来读取它，以设置为高性能，并在撤销时设置为之前使用的电源计划；没有管理员权限）。 游戏的行可以包含其中多个；开启或撤销其中一个只会更改其自身的单词或设置。 **以管理员身份运行** 授予游戏对您 PC 的完全访问权限；Windows 每次启动时都会询问，并且某些游戏或反作弊系统拒绝以这种方式运行。 之前的内容保存在其设置文件夹中的 `fixes.json` 文件中，其中包含其更改的每个游戏 .exe 的路径（路径可以包含您的 Windows 用户名）；它保留在您的 PC 上，并且永远不会包含在报告或导出中。 **撤销** 会将其恢复到原始状态。 重置或卸载（危险区域）会先将它们全部恢复。 |
| **着色器缓存** | 仅当您按下报告中的 **清除着色器缓存…** 按钮并确认时：它会清空图形驱动程序的着色器缓存，位于 `%LOCALAPPDATA%`（NVIDIA、AMD、Intel、DirectX）和 `C:\ProgramData\NVIDIA Corporation\NV_Cache`，以及游戏的 Steam 着色器缓存。 |

**Linux**

| | |
|---|---|
| **Reads** | 读取 Linux 在 `/proc` 中发布的内容（与 `top` 读取的位置相同），您正在监视的游戏的日志和崩溃文件（对于通过 Proton 或 Wine 运行的游戏，在其自身的前缀内），通过 `journalctl` 的系统日志（崩溃、图形驱动程序、内存不足、硬件和驱动程序错误），以及来自 `/sys`、`df` 和 NVIDIA 卡的 `nvidia-smi` 的硬件读数。 |
| **Writes** | 将所有内容写入一个文件夹 `~/aGolden/aGoldenDiagnose`：其报告和日志位于 `Files`（或如果早期版本已经将它们保存在那里，则位于 `~/Documents/aGoldenDiagnose`），其设置位于 `Settings`（从 `~/.config/aGoldenDiagnose` 移动而来），以及您导出的 .zip 报告或保存的 .txt 中断报告，位于报告旁边的 `Exports`（或当该文件夹仍然包含文件时，位于 `~/Downloads/aGoldenDiagnose`）。当您按下 **Update** 或 **Force update** 时，它会下载新的 AppImage 并将其放置在旧 AppImage 的位置。如果您使用 Steam 启动选项（如下所示）：脚本 `~/aGolden/aGoldenDiagnose/agd-run.sh`，以及为每个运行的游戏在 `~/aGolden/aGoldenDiagnose/runs` 中创建的几个小文件，在生成报告后删除（或 7 天后）。当 **Watch my PC** 开启时，它还会将其最后两分钟的读数（处理器、显卡和内存使用情况和温度，以及最多 5 个最繁忙的程序名称）保存在其设置文件夹中的 `last-readings.json` 中；关闭 **Watch my PC** 会删除该文件。仅此而已。 |
| **对系统的更改** | 没有，除非您开启 **Start when I sign in** 或 **Keep alive**，它们会将一个小型文件 `~/.config/autostart/aGoldenDiagnose.desktop` 放入您自己的自启动文件夹中，或者 **Show in the applications menu**，它会将一个文件放入 `~/.local/share/applications`。关闭它们会删除这些文件。当 **Keep alive** 开启时，其助手会在应用程序结束时重新启动应用程序。 |
| **Administrator rights** | 永远不需要。只有可选的 **Deep check (asks for your password)** 按钮，当您按下它时，它会通过您的系统密码提示 (`pkexec`) 运行 `smartctl` 以读取每个驱动器的健康状况。它仅读取。 |
| **Game files** | 永不更改。它不会附加到游戏（没有 ptrace），不会读取它们的内存，也不会触碰它们的防作弊机制。**Verify the game's files** 仅要求 Steam 检查它们。 |
| **Shader caches** | 仅当您在报告上按下 **Clear shader caches…** 并确认时：它会清空 `~/.cache/nvidia/GLCache`、`~/.cache/mesa_shader_cache` 和游戏的 Steam 着色器缓存。 |

Linux 不允许外部程序查看游戏如何结束，或者其窗口是否停止响应。该应用本身会通过以下方式识别崩溃：systemd 记录的核心转储、`/var/crash` (Ubuntu, Mint) 中的崩溃报告、系统日志中的一行、游戏自己的崩溃文件和日志。仅适用于 Windows 的 **崩溃转储…** 按钮不会显示。

### Steam 启动选项 (Linux, 可选)

为了获得完整的画面，请通过一个小脚本启动游戏：**设置 → Linux → 复制启动选项**，然后在 Steam 中将其粘贴到游戏的 **属性 → 常规 → 启动选项** 中。它看起来像 `"/home/<you>/aGolden/aGoldenDiagnose/agd-run.sh" %command%`。

在此版本之前使用过启动选项吗？它位于 `~/.local/share/aGoldenDiagnose`；该应用已将其移动，并在旧位置留下一个两行文件，将控制权交给新脚本，以便您的游戏继续启动。粘贴新的启动选项一次（设置中显示），然后旧文件就可以删除了。

- 报告随后会显示游戏的 **真实退出代码**（或结束它的信号，例如段错误）以及 **游戏运行时打印的所有内容**，这通常会说明出了什么问题。
- 以这种方式启动的游戏即使在 **单独监视来自我的启动器的游戏** 关闭时也会被监视。
- 如果在游戏运行时关闭了 aGoldenDiagnose，则报告会在下次打开时生成。
- 可选：**Proton 自己的日志**（默认关闭，直到您启用它）要求 Proton 为这些运行写入其详细日志，并将其添加到报告中。这可能会降低游戏速度并使其变得很大。
- 该脚本是一个纯文本文件，您可以阅读：它完全按照 Steam 的要求启动游戏，记录其启动和结束时间以及退出代码，并保存游戏打印的内容。它不会启动任何其他程序，也不会将任何内容发送到任何地方。要停止使用它，请删除 Steam 中的启动选项。

## 它通过互联网发送的内容

本身：什么都不发送。没有帐户、没有跟踪，也没有“回家”功能。它在打开时不会从互联网加载任何内容：Windows 的拼写检查器已关闭，因此不会下载任何拼写词典。

**早期版本会自行联网。** 1.73 及更早版本会在打开后大约一秒钟自行检查此页面是否有新版本（以及在您离开应用 30 分钟后再次检查），并且在 Windows 上会在打开时从 Google 下载拼写词典。 没有安装任何内容，也没有任何关于您或您的电脑的信息被发送，除了任何网络请求都会显示的信息（您的 IP 地址，以及应用程序名称发送给 GitHub），但这一切都发生在您不知情的情况下。 1.75 版本修复了这两个问题，并且这些较旧的下载已从 Releases 页面移除（它们的代码仍然保留在此仓库的历史记录中）。

它仅在以下情况以及使用相应功能时才联网：

- **检查更新**（仅在您按下它时，或者如果您启用**在应用程序打开时检查更新**，默认情况下关闭时）会请求此存储库的发布页面以获取最新版本。**更新**首先显示该版本的说明、日期、大小和 SHA-256，并且仅在您按下**同意并更新**后才从那里下载它（GitHub 会像任何下载一样查看您的 IP 地址）。**强制更新**（设置 → 更新，在再次按下它之后）即使您已经拥有最新版本也会执行相同的操作。它绝不会自行更新，并且**设置 → 告知我何时有可用更新**会关闭新版本发布时的通知。
- **监控我的网络**（默认情况下关闭）会 ping 您的路由器、`1.1.1.1` 和 `8.8.8.8`，并查找 `example.com`，以确定您的连接是否正常工作。
- **报告中的搜索按钮**会在您的浏览器中打开网络搜索（Brave Search），包括**社区补丁和修复模组**行，该行会在 Nexus Mods、GitHub、ModDB 和 Steam Workshop 上搜索该游戏。应用程序本身不会向这些网站请求任何内容，也不会下载任何模组。
- **已知问题和补丁**（在报告中，仅在您按下其按钮时）会针对该游戏，通过其 Steam 编号，或当它不是 Steam 游戏时通过其名称，请求一个网站。不会发送关于您或您的 PC 的任何信息。**PCGamingWiki**：`www.pcgamingwiki.com`（其游戏页面和该页面部分列表）。**Steam：补丁说明**：`api.steampowered.com`（游戏的新闻列表）。**Linux：ProtonDB 和反作弊**（仅限 Linux）：`www.protondb.com`（游戏的评分）和 `raw.githubusercontent.com`（Are We Anti-Cheat Yet 列表，整个文件）。仅显示标题和链接；页面会在您的浏览器中打开。
- **搜索 Steam**（在**选择游戏…** / **不是正确的游戏？** 中，仅在您按下它时）会将您键入的游戏名称发送到 `store.steampowered.com` 并列出匹配项，以便您可以确定程序实际上是什么游戏。紧挨着的**搜索 PCGamingWiki** 会将该名称发送到 `www.pcgamingwiki.com` 并列出其页面（原始游戏和其重制版是单独的页面）。不会发送任何其他信息。
- **商店中的游戏封面**（设置，默认情况下关闭）会在“游戏”选项卡中显示每个游戏自己的封面图片。Steam 游戏首先使用 Steam 已经保存在您 PC 上的图片：应用程序仅在设置开启时从您的 Steam 文件夹 (`appcache\librarycache`) 读取它，并且不会为此加载任何内容；否则，应用程序会请求 `steamstatic.com`（Steam）、`catalog-public-service-prod06.ol.epicgames.com`（Epic 游戏）、`api.gog.com`（GOG 游戏）或 `store.steampowered.com`（任何其他游戏，仅当 Steam 游戏具有完全相同的名称时）。仅发送游戏的商店编号或名称，不会发送关于您或您的 PC 的任何信息。您自己选择的图片（右键单击封面 → **封面图片…**）会保留在您的 PC 上，并且绝不会发送。
- **检查新的修复**（在报告中，仅在您按下它时）会从此存储库通过 `raw.githubusercontent.com` 下载一个文件 `fixes.json`。不会发送任何内容。该文件包含文本、链接以及应用程序已经拥有的修复名称；它无法向您的 PC 添加应用程序本身未提供的更改。
- **使用 AI 解释**（可选；除非开启**显示 AI 功能**，否则不会显示任何内容，并且除非您选择 AI 并按下 **✨ 解释**，否则不会发送任何内容）会将该报告的文本仅发送到在**设置 → AI** 中选择的 AI，以及您自己的密钥：
  - **Claude**：`api.anthropic.com`。
  - **OpenRouter**：`openrouter.ai`。其模型列表会在您打开该选项时从 `openrouter.ai/api/v1/models` 读取（不会与其发送关于您的任何信息）。**免费模型由可能保留您发送的内容或对其进行训练的提供商运行**；应用程序会在选择旁边说明这一点，并且您的 OpenRouter 帐户的**设置 → 隐私** 可以关闭这些提供商。
  - **其他服务**：仅您键入的地址（必须以 `https://` 开头，或者对于您自己 PC 上的服务以 `http://` 开头）；应用程序会将 `/chat/completions` 添加到它。在您键入一个地址之前，不会将任何内容发送到任何地方。
  - **在此 PC 上 (Ollama)**：仅 `127.0.0.1`：没有任何内容离开 PC。
  - 您的密钥会加密保存在您的 PC 上（针对您的 Windows 帐户），并且仅发送到其所属 AI 的地址。**测试** 会发送一个单词（“用单个单词 OK 回复”）。
- **单独解释每个报告**（可选，默认情况下关闭）与自行按下**解释** 相同，即在首次打开崩溃报告时：该报告的文本会发送到您设置的 AI（在设置 → AI 中选择的 AI）。正常关闭的游戏报告会被忽略。
- **询问它**（在 PC 选项卡上，仅在您按下 **✨ 询问** 时）会将您的问题与应用程序针对该问题找到并建议的内容一起发送到相同的 AI（在设置 → AI 中选择的 AI，在其上述地址处）。较长的答案可能需要最多 3 次请求才能回答一个问题（当答案达到长度限制时，应用程序会要求它继续，最多两次）；每次请求都会消耗您自己的密钥。**报告它** 仅会在您的浏览器中打开此页面的问题表单；在您发布它之前，不会发布任何内容。
- **在网上查找修复**（在报告中，仅在您按下它时；需要**显示 AI 功能**，默认情况下关闭，以及 Claude，或者 OpenRouter 且 **允许“查找修复”通过 OpenRouter 搜索网络** 开启，默认情况下关闭）会将该报告发送到您自己的 AI，该 AI 会在网上搜索修复：游戏、错误、报告页面显示的内容（数字、尝试过的事情、您开启的修复以及它们的效果、其他正在运行的程序）以及从应用程序收集的每个日志中的每行错误和最后 50 行（最多约 14,000 个字符的日志）。您的 Windows 用户名和 PC 名称在发送之前会被替换为 `*`。它仅发送到 `api.anthropic.com`（Claude）或 `openrouter.ai`（OpenRouter）。
- **来自 LibreHardwareMonitor 的温度**（仅在您运行它时）：应用程序会从 LibreHardwareMonitor 在您的 PC 上的 Web 服务器 (`127.0.0.1:8085`) 读取处理器、内存和主板的温度，因为 Windows 无法在没有驱动程序的情况下提供它们。没有任何内容离开 PC，并且在它未运行时不会请求任何内容（它会每 2 分钟检查一次）。
- **来自 MSI Afterburner 的读数**（仅在开启开关 **使用已运行的监控工具的读数** 时；默认情况下关闭，并且仅在您运行 MSI Afterburner 时）：应用程序会读取 MSI Afterburner 在您的 PC 上共享的读数块（其共享内存，只读），并且仅将其用于它自己无法获取的读数：显卡的负载、温度、显存和功耗（这是 AMD 和 Intel 显卡获取它们的方式），以及处理器的负载和温度。其它的读数（风扇转速、电压、时钟、帧速率…）会列在其所属的图块下，使用该工具自己的名称。没有任何内容离开 PC，不会启动或安装任何内容，并且不会触碰 MSI Afterburner 的设置。想法：B.K.
- **温度以摄氏度、华氏度或开尔文显示**：设置 → PC 和互联网 → **显示温度单位**（默认情况下为摄氏度；报告的温度图表保持在 °C）。
- **读数来源**会写在其旁边：单击 PC 选项卡的处理器、内存或显卡图块，并且每个值都以其来源结尾（Windows、图形驱动程序自己的工具、LibreHardwareMonitor 或 MSI Afterburner）。下面的**来源**列表会显示当前具有值的每个来源；如果有两个或多个，您可以单击要显示的图块（保存在应用程序的设置中；**默认** 会撤销它）。

## 自行检查

这里没有任何隐藏或混淆：下载文件中的文件就是这些文件，原样呈现。你可以用 7-Zip 打开 .exe 文件，或者使用 `--appimage-extract` 运行 AppImage 文件，然后进行比较。

- **代码** 位于 `desktop/`（应用程序本身）、`web/`（界面）、`desktop/win-reader.js`（负责向 Windows 请求进程列表、事件日志和硬件信息的部分；请参阅上面的“它如何与 Windows 交互”）和 `desktop/linux-helper.js`（Linux 上的相同功能）。
- **检查下载文件的 SHA-256。** 发布说明中列出了每个文件的 SHA-256 值（GitHub 在发布页面中每个文件旁边也会显示）。在 Windows 上，在 PowerShell 中：

  ```
  Get-FileHash .\aGoldenDiagnose.exe -Algorithm SHA256
  ```

在 Linux 上：`sha256sum aGoldenDiagnose.AppImage`。两者必须一致。
- **下载在此处公开构建。** 每个版本都是由 GitHub 自己的机器根据此仓库中的代码构建的：请参阅 **Actions** 选项卡。发行说明提供了每个文件的 SHA-256 值以及指向构建它的运行的链接。每个版本首先以 **草稿** 的形式发布：对其文件进行扫描和测试，然后才手动发布。应用程序的检查更新功能只会看到已发布的版本。
- **每个下载都带有签名证明。** GitHub 签署记录，说明从该仓库的哪个提交构建了每个文件。使用 [GitHub 命令行工具](https://cli.github.com)，您可以自行检查下载：

  ```
  gh attestation verify aGoldenDiagnose.exe -R SirGoldenTaco/agoldendiagnose-app
  ```

- **病毒扫描：**当发布说明中列出 VirusTotal 链接时，`aGoldenDiagnose.exe`、AppImage 和 `aGoldenDiagnose-windows.zip` 会在构建后立即发送到那里，链接显示大约 70 个杀毒引擎对它们的看法。
- **没有日志服务器，没有隐藏上传。** 应用程序自己的日志保留在您的电脑上。它连接的唯一位置如上所述，在“它通过互联网发送的内容”部分中列出。
- **在 Windows 上自行构建，** 使用 Node.js 22：

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

The result is `desktop\dist\aGoldenDiagnose.exe`.
- **在 Linux 上自行构建，** 使用 Node.js 22：

  ```
  cd desktop
  cp -r ../web web
  mkdir -p native
  npm install
  npm run dist:linux
  ```

结果是 `desktop/dist/aGoldenDiagnose.AppImage`。

## 移除它

**Windows:** 最简单的方法是 **设置 → 危险区域 → 卸载**：它会将 **你可以撤销的修复** 恢复，从 Windows 启动项和开始菜单中移除该应用，删除其在 `C:\Users\<you>\aGolden\aGoldenDiagnose` 中的设置，然后告知你 `aGoldenDiagnose.exe` 的位置以便你删除它。 你的报告（其 `Files` 文件夹）会保留，除非你在弹出窗口中勾选 **同时删除我的保存文件**；你为报告选择的文件夹始终会保留。手动操作：首先关闭修复（在报告上点击 **撤销**，或删除上面列出的 **你可以撤销的修复** 下的值），关闭 **开机启动** 和 **保持运行**（如果已启用），退出它（右键单击时钟旁边的图标 → 退出），然后删除 `aGoldenDiagnose.exe` 和 `C:\Users\<you>\aGolden\aGoldenDiagnose`（或从 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 卸载）。

**Linux:** **设置 → 危险区域 → 卸载** 会删除其在 `~/aGolden/aGoldenDiagnose` 中的设置、自动启动和菜单项，并告知你 AppImage 的位置；你的报告会保留，除非你勾选该复选框。手动操作：关闭 **登录时启动**、**保持运行** 和 **在应用程序菜单中显示**（如果你已启用它们），从 Steam 游戏中删除启动选项（如果你使用了它），从托盘图标退出它，删除 AppImage 和 `~/aGolden/aGoldenDiagnose`（以及 `~/.local/share/aGoldenDiagnose/agd-run.sh`，如果它仍然存在于旧版本中）。

## Notes

- **此副本没有同步功能。** 此副本没有同步功能，也没有登录到同步服务器的方式。版本高达 1.118 在设置中错误地显示了一个“通过我的同步服务器使用 Claude”开关；它在这里什么也没做（没有发送任何内容），并且此页面在 2026 年 12 月 1 日之前错误地描述了同步功能。
- Windows 10 和 11，64 位。Linux，64 位，带有 systemd（大多数发行版），用于系统日志读取。
- 图形卡温度和功耗读数在 Windows 上需要 NVIDIA 显卡，或者在任何显卡上启用开关后运行 MSI Afterburner；在 Linux 上，它们也适用于 AMD 显卡。其余的适用于任何显卡。
- 导出时隐藏您的姓名会替换您的用户名、您的主文件夹名称和您的电脑名称（长度小于 3 个字母的名称将保持不变，因为它们可能与普通单词匹配）。游戏在其自身日志中写入的其他内容，例如游戏内玩家名称，将保持不变：如果您关心，请在发送之前查看 .zip 文件。
- Linux 上的托盘图标需要一个显示托盘图标的桌面环境（KDE、Cinnamon、Xfce 可以；GNOME 需要 AppIndicator 扩展）。
- **Steam Deck：** 在桌面模式下使用。在游戏模式下没有托盘也没有可以切换的窗口；Steam 启动选项仍然会记录每次运行，并且报告将在您下次在桌面模式下打开应用程序时生成。
- **Steam 安装为 Flatpak：** Steam 无法看到启动选项脚本，直到您允许它一次：`flatpak override --user --filesystem=xdg-data/aGoldenDiagnose com.valvesoftware.Steam`。
- 图形卡使用情况：通过 `nvidia-smi` 读取 NVIDIA 显卡；通过内核自身的每程序计数器读取 AMD 和 Intel 显卡（无需额外工具）。
- 这是一个业余项目，按原样提供，不提供任何保证。它与任何游戏、启动器或硬件制造商无关。
- 发现问题？在此仓库中打开 issue（表单会提醒您不要包含个人详细信息）。发现安全问题？请按照 [SECURITY.md](.github/SECURITY.md) 中的说明私下报告。

## 发生了什么变化

每个版本以及其中发生的所有更改都在 [变更日志](CHANGELOG.md) 中。每个发布版本还会列出更改的文件并链接到确切的差异。

## 许可

MIT：请参阅 [LICENSE](LICENSE)。
