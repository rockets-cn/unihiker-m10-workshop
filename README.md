# UNIHIKER M10 Workshop
## Mac 插线断网 / Mac USB preflight

先下载新版技能包，插线前查看 [Mac 网络指南](MAC.md)。仅检查可运行 `/bin/bash mac-m10.sh watch`。若之前遇到断网，经本人同意可在 Mac 终端运行 `/bin/bash mac-m10.sh prepare`，看到提示后再插板。

> 我用 Mac 通过 USB 连接 M10。请使用 m10-workshop，在 Mac 本机先检查 Wi-Fi 和板子路由。插板前若有断网风险，先告诉我怎样在本地运行 mac-m10.sh prepare，等我确认再调整。已插板请先运行 check，分别验证 10.1.2.3 和 WorkBuddy。保留 USB 连接，不更改 IP 和 DNS。

> Use m10-workshop on my Mac. Before USB, explain local mac-m10.sh prepare and ask before changing service order. If already connected, run check first. Test 10.1.2.3 and WorkBuddy separately. Keep USB active and leave IP and DNS unchanged.

## 国内入口 / China mirror

[Gitee 仓库](https://gitee.com/rocketscn/unihiker-m10-workshop) · [下载技能包](m10-workshop.zip) · [下载离线工作坊](M10-Kit.zip) · [课件](M10.pptx)

点击文件再选择下载。解压 M10-Kit.zip 后打开 index.html，可离线浏览 14 组双语提示词。WorkBuddy 对话仍可能需要联网。只需安装技能时，请单独下载 m10-workshop.zip。

## 复制给 WorkBuddy / Installation prompt

> 请从 https://gitee.com/rocketscn/unihiker-m10-workshop 获取 m10-workshop.zip，或使用我提供的同名本地包。检查 SKILL.md 和脚本后，将 m10-workshop 安装到当前 WorkBuddy 并启用。已有同名技能时先询问再覆盖。若无法直接安装，请指导我手动导入。最后读取技能说明并报告结果，不操作硬件。

> Get m10-workshop.zip from https://gitee.com/rocketscn/unihiker-m10-workshop or use my local copy. Inspect SKILL.md and the scripts, then install and enable m10-workshop in WorkBuddy. Ask before replacing an existing skill. If direct installation is unavailable, guide me through manual import. Verify by reading the skill instructions. Do not operate hardware.

[双语工作坊 / Workshop](https://rockets-cn.github.io/unihiker-m10-workshop/) · [WorkBuddy 邀请 / Optional invitation](https://rockets-cn.github.io/unihiker-m10-workshop/invite.html)

下载 [m10-workshop.zip](m10-workshop.zip) 并导入支持 SKILL.md 的助手。使用数据线连接行空板，先运行 check.py 检查依赖，再按网页提示完成 T1–T5。请提前测试 USB 摄像头和图形桌面。邀请链接由 Rockets 提供，已有账号可跳过。

Import the skill ZIP into a compatible agent. Connect your M10 via USB and run check.py on the board. Follow the 14 bilingual prompts. For T5 use a USB camera and a graphical session. Frames stay on the board. Read [SKILL.md](SKILL.md) for commands and verification steps.

[Offline kit](M10-Kit.zip) · [Slides](M10.pptx) · [Credits](CREDITS.md)

感谢 [mengchangfeng / m10_](https://gitee.com/mengchangfeng/m10_) 的早期课堂技能。此项目独立编写，未复制第三方 Skill。Thanks to mengchangfeng for the original classroom reference and OpenCV for the local face detector. Model terms are in MODEL-LICENSE.txt.
