const tasks=[
 [
  "安装",
  "安装 M10 技能",
  "Install the M10 skill",
  "请从 https://gitee.com/rocketscn/unihiker-m10-workshop 获取 m10-workshop.zip，或使用我提供的同名本地包。检查 SKILL.md 和脚本后，将 m10-workshop 安装到当前 WorkBuddy 并启用。已有同名技能时先询问再覆盖。若无法直接安装，请指导我手动导入。最后读取技能说明并报告结果，不操作硬件。",
  "Get m10-workshop.zip from https://gitee.com/rocketscn/unihiker-m10-workshop or use my local copy. Inspect SKILL.md and the scripts, then install and enable m10-workshop in WorkBuddy. Ask before replacing an existing skill. If direct installation is unavailable, guide me through manual import. Verify by reading the skill instructions. Do not operate hardware.",
  "新对话中检查能否读取 m10-workshop。",
  "Check that a new chat can read m10-workshop."
 ],
 [
  "准备",
  "检查连接与 Mac 网络",
  "Check USB and Mac networking",
  "先识别电脑系统。若为 macOS，按以下要求操作。我用 Mac 通过 USB 连接 M10。请使用 m10-workshop，在 Mac 本机先检查 Wi-Fi 和板子路由。插板前若有断网风险，先告诉我怎样在本地运行 mac-m10.sh prepare，等我确认再调整。已插板请先运行 check，分别验证 10.1.2.3 和 WorkBuddy。保留 USB 连接，不更改 IP 和 DNS。 非 Mac 电脑按常规方式检查 M10。",
  "Detect the host OS first. On macOS: Use m10-workshop on my Mac. Before USB, explain local mac-m10.sh prepare and ask before changing service order. If already connected, run check first. Test 10.1.2.3 and WorkBuddy separately. Keep USB active and leave IP and DNS unchanged. On other computers, use the standard M10 checks.",
  "能读到技能说明，也能找到板子。",
  "Confirm both the skill and the board are available."
 ],
 [
  "T1",
  "显示组号",
  "Show your team number",
  "用 m10-workshop 在 M10 上运行并说明验证方法。请用 M10 Skill 在板上持续显示「第 1 组」，告诉我如何停止程序。",
  "Use m10-workshop to run this on the M10 and explain how to verify it. Use the M10 skill to keep “Team 1” on the board’s screen. Show me how to stop the program.",
  "替换组号，确认显示不消失。",
  "Use your team number. Check it stays visible."
 ],
 [
  "T2",
  "读取光照",
  "Read the light sensor",
  "用 m10-workshop 在 M10 上运行并说明验证方法。停止上一版程序。每半秒读取一次板载光照原始值，在屏幕上显示。",
  "Use m10-workshop to run this on the M10 and explain how to verify it. Stop the previous program. Read and display the raw light value every half second.",
  "遮住再移开手，读数先降后升。",
  "Cover and uncover the sensor. Watch the value."
 ],
 [
  "T3",
  "设计光照仪表",
  "Build a light meter",
  "用 m10-workshop 在 M10 上运行并说明验证方法。保留刷新频率，放大数字。加亮度条，按读数显示偏暗、适中或明亮。",
  "Use m10-workshop to run this on the M10 and explain how to verify it. Keep the refresh rate. Enlarge the number and add a bar with dim, medium and bright labels.",
  "缓慢移开手，观察亮度条和等级。",
  "Move your hand away. Check the bar and label."
 ],
 [
  "T4",
  "按键交互",
  "Add button controls",
  "用 m10-workshop 在 M10 上运行并说明验证方法。按 A 切换光照和加速度。按 B 调光照阈值，低于阈值时提醒，回升后清除。",
  "Use m10-workshop to run this on the M10 and explain how to verify it. Use A to switch between light and acceleration. Use B to set the light threshold. Show an alert only below it.",
  "连续切换三次，再遮挡传感器。",
  "Switch three times, then cover the sensor."
 ],
 [
  "T5.1",
  "打开摄像头",
  "Preview the camera",
  "用 m10-workshop 在 M10 上运行并说明验证方法。保存并停止 T4。检查 M10 上的 OpenCV 和 USB 摄像头。在板上预览 320×240 画面，不存图、不上传。 仅用本地依赖，不保存或上传图像，退出时释放摄像头。",
  "Use m10-workshop to run this on the M10 and explain how to verify it. Save and stop T4. Check OpenCV and the USB camera on the M10. Preview at 320×240 locally. Never save or upload images. Use local dependencies only. Do not save or upload frames. Release the camera on exit.",
  "挥手确认画面流畅，再关闭预览。",
  "Wave to check the feed, then close the preview."
 ],
 [
  "T5.2",
  "框出人脸",
  "Detect faces",
  "用 m10-workshop 在 M10 上运行并说明验证方法。用本地 Haar 正脸模型检测人脸并画框。先查 OpenCV 数据目录，再查项目目录。找不到就报告，不下载。 仅用本地依赖，不保存或上传图像，退出时释放摄像头。",
  "Use m10-workshop to run this on the M10 and explain how to verify it. Draw face boxes with a local Haar cascade. Check OpenCV data, then the project folder. Report missing files without downloading. Use local dependencies only. Do not save or upload frames. Release the camera on exit.",
  "正对镜头再离开，确认方框随之消失。",
  "Face the camera, then step away. The box should disappear."
 ],
 [
  "T5.3",
  "让迎宾牌打招呼",
  "Greet a visitor",
  "用 m10-workshop 在 M10 上运行并说明验证方法。默认显示 Ready。连续 3 帧检测到人脸，显示 Hello Maker! 连续 2 秒无人脸，恢复 Ready。 仅用本地依赖，不保存或上传图像，退出时释放摄像头。",
  "Use m10-workshop to run this on the M10 and explain how to verify it. Start with Ready. Show Hello Maker! after three frames with a face. Reset to Ready after two seconds without a face. Use local dependencies only. Do not save or upload frames. Release the camera on exit.",
  "同伴入镜再离开，重复两轮。",
  "Ask a volunteer to step in and out twice."
 ],
 [
  "T5.4",
  "设计自己的欢迎语",
  "Customize the greeting",
  "用 m10-workshop 在 M10 上运行并说明验证方法。保留检测规则。按 A 切换中英文欢迎语，按 B 退出并释放摄像头。 仅用本地依赖，不保存或上传图像，退出时释放摄像头。",
  "Use m10-workshop to run this on the M10 and explain how to verify it. Keep the detection rules. Press A to switch the greeting between Chinese and English. Press B to quit and release the camera. Use local dependencies only. Do not save or upload frames. Release the camera on exit.",
  "切换语言，再退出并重新打开摄像头。",
  "Change languages, quit and reopen the camera."
 ],
 [
  "备选",
  "没有模型时用运动检测",
  "Try motion detection without a model",
  "用 m10-workshop 在 M10 上运行并说明验证方法。改用相邻帧灰度差检测运动。挥手时显示 Hello! 画面静止 2 秒后恢复 Ready。只在本地处理。 仅用本地依赖，不保存或上传图像，退出时释放摄像头。",
  "Use m10-workshop to run this on the M10 and explain how to verify it. Use grayscale frame differences to detect motion locally. Show Hello! on movement and Ready after two still seconds. Use local dependencies only. Do not save or upload frames. Release the camera on exit.",
  "固定镜头再挥手。此模式只判断运动。",
  "Keep the camera still. This mode detects movement only."
 ],
 [
  "项目一",
  "会怕黑的电子宠物",
  "A pet that fears the dark",
  "用 m10-workshop 在 M10 上运行并说明验证方法。从 T4 另存新版本。光线暗时显示「开灯嘛」，按 A 显示「好多了」。变亮后重置。",
  "Use m10-workshop to run this on the M10 and explain how to verify it. Save a copy of T4. In dim light show “Lights on, please!” Press A for “Much better.” Reset in bright light.",
  "遮住、按 A、移开手，再遮一次。",
  "Cover, press A, uncover and cover again."
 ],
 [
  "项目二",
  "双人解锁彩蛋",
  "A surprise for two",
  "用 m10-workshop 在 M10 上运行并说明验证方法。沿用 T5 的人脸框。只有一人时提示「再找一位朋友」。两人同时入镜满 2 秒显示暗号，少于两人就隐藏。 仅用本地依赖，不保存或上传图像，退出时释放摄像头。",
  "Use m10-workshop to run this on the M10 and explain how to verify it. Use the T5 face boxes. With one face, show “Bring a friend.” Reveal a secret after two seconds with two faces. Hide it if one leaves. Use local dependencies only. Do not save or upload frames. Release the camera on exit.",
  "两位同伴入镜，轮流离开。",
  "Ask two volunteers to take turns stepping away."
 ],
 [
  "项目三",
  "邻组求助器",
  "A help button for two teams",
  "用 m10-workshop 在 M10 上运行并说明验证方法。让同一局域网的两块 M10 用 HTTP 通信。按 A 发送求助，对方按 B 确认。超时显示「未送达」。",
  "Use m10-workshop to run this on the M10 and explain how to verify it. Connect two M10 boards over local HTTP. Press A to ask for help and B on the other board to reply. Show a timeout if delivery fails.",
  "试一次正常回复，再断开接收端重试。",
  "Test a reply, then disconnect the receiver."
 ]
]