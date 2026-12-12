# Mac 连接 M10 时保持 Wi-Fi 上网

在 Mac 本机操作，不要把脚本上传到 M10。先下载并解压 m10-workshop.zip，在终端进入 scripts 目录。仓库或离线包版本的脚本位于根目录。Mac 自带 Bash 即可，无需安装 Python。

## 最简单的做法

首次插板前先安装技能。若曾经插板断网，先拔板，等 Wi-Fi 恢复。在终端中运行下列命令后，看到提示再插线。

```bash
/bin/bash mac-m10.sh prepare
```

这条命令会请求管理员授权，允许本次在确认冲突时把 UNIHIKER 的网络服务移到 Wi-Fi 之后。密码仅在 Mac 终端内输入。它保留其他服务的相对顺序，不更改 IP、DHCP 或 DNS。更改成功后会保留设置，无需每次运行。若系统使用单位管理配置或 VPN，优先联系管理员。

只想观察插线前后差异，用 watch。已插板用 check。仅在同意调整且已插板时用 fix。需要恢复时保持同一块板连接，使用 restore。

```bash
/bin/bash mac-m10.sh watch
/bin/bash mac-m10.sh check
/bin/bash mac-m10.sh fix
/bin/bash mac-m10.sh restore
```

## 看结果

- SSH=1 或 HTTP=1 表示对应 TCP 端口可达，不等于完成 SSH 登录。浏览器打开 http://10.1.2.3 ，并从 WorkBuddy 发一条测试消息。
- WorkBuddy_HTTPS=1 表示 www.workbuddy.cn 的 IPv4 HTTPS 连接成功，不保证所有 Agent 服务在线。代理、认证页、防火墙可能影响结果。
- 只有默认路由落在已识别的行空板上才调整。脚本不猜测 en0 或 en5。若识别不出、Wi-Fi 也在 10.1.2.x、服务顺序已正确、或有 VPN 干扰，请不要反复运行 fix。
- 若默认路由正常但域名打不开，请检查网络详情和 DNS。脚本不会替换 DNS 或关闭 VPN。可在系统设置 → 网络 → 更多 → 设定服务顺序，将 Wi-Fi 拖到已确认的行空板服务之上。没有行空板服务时先检查数据线。
- 如插线后板子启动较慢，等系统启动完成再执行 check。服务顺序变更后复查失败会尝试恢复，若网络服务列表已改变则停止并提示。备份在 ~/Library/Application Support/M10-Workshop/。
- 无法调整单位电脑时，在允许设备互访的同一 Wi-Fi 下使用板子的实际无线 IP。不要把 USB 地址当成无线地址。

## English

Run on your Mac, from the extracted skill's scripts directory. Before connecting USB, run `/bin/bash mac-m10.sh watch` for a read-only comparison or `/bin/bash mac-m10.sh prepare` to authorize a conditional priority adjustment. Plug in when prompted. With USB attached use check (read only), fix (authorized repair) or restore (undo the last matching change). Keep passwords in Terminal. Verify the board page and a real WorkBuddy message. No IP, DHCP or DNS changes. If a managed network, VPN or conflicting subnet is involved, ask the network administrator.

[Apple network service order](https://support.apple.com/guide/mac-help/change-order-network-services-mac-mchlp2711/mac) · [M10 local web page](https://www.unihiker.com/wiki/SystemAndConfiguration/system_and_configuration_local_web_page/)
