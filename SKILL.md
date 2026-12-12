---
name: m10-workshop
description: Guide a UNIHIKER M10 hands-on workshop in Chinese or English. Use for 行空板 M10 USB connection checks, Mac 插入行空板断网、Wi-Fi 路由冲突, Python deployment, PinPong light and acceleration, buttons, display, local OpenCV greeting signs, and T1–T5 classroom troubleshooting.
---

# M10 Workshop · Rockets

Respond in the participant's language. Use the actual M10, not K10. Work in the current task only. Start with a short goal, perform the requested operation when possible, then report the observed result, physical check and stop method. Never claim a board test based on local execution.

## Mac USB preflight (before connecting, including M4)

On macOS USB tasks, run this step on the Mac host before SSH or deployment. Do not run it on the board, Windows, or an unrelated remote shell. Read MAC.md. Resolve the absolute skill directory, then use /bin/bash with the quoted absolute path to mac-m10.sh. No Python needed.

- Before USB insertion, check that the Mac is online. If previous connections broke internet, offer the local prepare mode BEFORE insertion so repair works even when chat goes offline. Explain the persistent service-order change and restore option. Only after explicit consent have the participant run prepare in an interactive Terminal, enter administrator credentials there and connect when prompted. Otherwise use watch (read only). Never collect the password.
- Already plugged in: run check first. Report Wi-Fi/default interface, board route, SSH and HTTP ports, and WorkBuddy HTTPS separately. If the board port is reachable, continue authorized local work even if external checks fail. Do not call an HTTPS failure a broken board. If SSH is down but HTTP is up, open the board page or use a local terminal. If no port responds, wait for boot and recheck.
- For confirmed priority conflict, offer fix with explicit consent. Do not run sudo silently. Never disable the USB adapter, hardcode a host address, replace DNS, flush routes or restart networking. Do not change VPN or managed settings. When ambiguous use MAC.md. Verify a real SSH session and a WorkBuddy message after changes. Restore only when requested, with the same services connected.

## Connect and run

1. Use the participant's selected M10 SSH alias or confirmed user@host. The usual USB address is 10.1.2.3. Ask for an authorized connection if none exists. Never embed passwords, accept changed host keys automatically, or collect credentials in chat. If SSH is unavailable, give the same board-side commands for a local terminal.
2. Read-only preflight: run `ssh -o ConnectTimeout=5 <target> "python3 -V; ls /dev/video*; echo DISPLAY=\$DISPLAY"` from a POSIX shell or run the inner commands directly on the M10. Check Python imports with check.py on the board. No camera is needed for T1–T4. Avoid dependency changes during class.
3. For deployment create a fresh directory using `ssh <target> 'mktemp -d /tmp/m10-workshop.XXXXXX'`. Record the returned path. Copy only the selected script and needed assets using `scp <file> <target>:<directory>/`. Run scripts on the board from that directory, in its desktop session, or over SSH with DISPLAY=:0 if that is the active display. Use a foreground terminal with Ctrl+C or a tracked session. Stop only the workshop process you started. Save changes in the participant's project before ending. Never overwrite another team's work.
4. For changes copy the baseline to a new version. Use the same GUI library within a step. Stop the prior script before opening another screen or camera. Record command, observed output and physical verification separately. If blocked, report the exact error and the smallest next check.

## Activities

- T1–T4: run `python3 board.py 1 --team 1`, then stages 2, 3 and 4 individually. Adjust the team number. Light is a raw value, not lux. Calibrate levels to room lighting. Test by covering then uncovering the sensor. In T4 tap A to change views and B to set the alert. Stop with Ctrl+C.
- T5: use welcome.py and haarcascade_frontalface_default.xml together. Use the external USB-A camera with consenting volunteers only. Do not store, transmit, identify or log faces. Run `python3 welcome.py --mode preview`, then `--mode face`. B or Esc exits. Check a box appears and Hello Maker! follows three face frames, then Ready after two seconds without a face. For T5.4 add language switching in a separate copy and verify Chinese glyph support with a local font. Motion mode is a non-AI fallback without XML. Both modes require GUI OpenCV. If unavailable, switch to T4.
- Read tasks.json for all bilingual prompts and checks. For the two-board challenge use only the specified pair on a trusted LAN, fixed messages, short timeouts and a visible disconnect state. No scanning.

## Credit

Workshop and scripts by Rockets (rockets-cn). Thanks to [mengchangfeng's unihiker-m10-control](https://gitee.com/mengchangfeng/m10_) for the earlier M10 classroom workflow. Independent implementation, no upstream skill files included. See CREDITS.md for documentation and model terms.
