"""Run on M10 with python3 board.py STAGE --team 1. Ctrl+C stops."""
import argparse
import time
from unihiker import GUI

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("stage", type=int, choices=(1, 2, 3, 4))
    parser.add_argument("--team", type=int, default=1)
    args = parser.parse_args()
    gui = GUI()
    gui.draw_text(x=12, y=12, text="M10   /   T%d" % args.stage, font_size=19)
    display = gui.draw_text(x=12, y=84, text="Team %d" % args.team, font_size=31)
    if args.stage == 1:
        while True:
            time.sleep(1)
    from pinpong.board import Board
    from pinpong.extension.unihiker import light, accelerometer, button_a, button_b
    Board().begin()
    caption = gui.draw_text(x=12, y=157, text="Light", font_size=18)
    bar = gui.draw_text(x=12, y=202, text=" ", font_size=16, color="#006963")
    alert = gui.draw_text(x=12, y=250, text=" ", font_size=14, color="#B53300")
    motion = a0 = b0 = False
    threshold, last = 100, 0
    while True:
        now = time.monotonic()
        if args.stage == 4:
            a, b = button_a.is_pressed(), button_b.is_pressed()
            if a and not a0:
                motion = not motion
                last = 0
            if b and not b0:
                threshold = (threshold + 100) % 1100
                last = 0
            a0, b0 = a, b
        if now - last >= .5:
            last = now
            value = int(light.read())
            display.config(text=("%.1f" % accelerometer.get_strength()) if motion else str(value))
            if args.stage >= 3:
                level = "Dim" if value < 100 else "Medium" if value < 500 else "Bright"
                caption.config(text="Acceleration" if motion else level)
                bar.config(text=" " if motion else ("|" * min(20, value // 50) or "."))
            if args.stage == 4:
                alert.config(text=("Low light! " if value < threshold else "Limit ") + str(threshold))
        time.sleep(.04)

if __name__ == "__main__":
    main()
