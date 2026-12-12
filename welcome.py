"""M10 T5.1–T5.3. Run in a graphical session. No file or network output."""
import argparse
import time
from pathlib import Path
import cv2

MODEL = "haarcascade_frontalface_default.xml"

def detector():
    locations = [Path(__file__).with_name(MODEL)]
    folder = getattr(getattr(cv2, "data", None), "haarcascades", None)
    if folder:
        locations.insert(0, Path(folder) / MODEL)
    for path in locations:
        if path.is_file():
            try:
                cascade = cv2.CascadeClassifier(str(path))
                if not cascade.empty():
                    return cascade
            except (cv2.error, SystemError):
                pass
    raise RuntimeError("Missing or invalid XML. Copy the model beside welcome.py or use --mode motion.")

class Greeting:
    def __init__(self):
        self.count = 0
        self.last = None

    def update(self, seen, now):
        self.count = self.count + 1 if seen else 0
        if seen and (self.count >= 3 or self.last is not None):
            self.last = now
        if self.last is not None and now - self.last >= 2:
            self.last = None
        return "Ready" if self.last is None else "Hello Maker!"

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--mode", choices=["preview", "face", "motion"], default="face")
    ap.add_argument("--camera", type=int, default=0)
    opt = ap.parse_args()
    model = detector() if opt.mode == "face" else None
    cap = cv2.VideoCapture(opt.camera)
    prev = None
    state = Greeting()
    try:
        cap.set(3, 320)
        cap.set(4, 240)
        if not cap.isOpened():
            raise RuntimeError("Check USB camera or try --camera 1")
        cv2.namedWindow("M10", cv2.WINDOW_NORMAL)
        cv2.setWindowProperty("M10", cv2.WND_PROP_FULLSCREEN, cv2.WINDOW_FULLSCREEN)
        while True:
            ok, frame = cap.read()
            if not ok:
                raise RuntimeError("No camera frame. Close other previews and check USB.")
            frame = cv2.resize(frame, (320, 240))
            gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
            seen = False
            if model is not None:
                faces = model.detectMultiScale(cv2.equalizeHist(gray), 1.2, 5, minSize=(36, 36))
                seen = len(faces) > 0
                for x, y, w, h in faces:
                    cv2.rectangle(frame, (x, y), (x+w, y+h), (0,255,90), 2)
            elif opt.mode == "motion":
                cur = cv2.GaussianBlur(gray, (7,7), 0)
                if prev is not None:
                    seen = cv2.countNonZero(cv2.threshold(cv2.absdiff(cur,prev), 25,255,0)[1]) > 1600
                prev = cur
            label = "Preview" if opt.mode == "preview" else state.update(seen, time.monotonic())
            view = cv2.copyMakeBorder(cv2.resize(frame,(240,180)),70,70,0,0,cv2.BORDER_CONSTANT)
            cv2.putText(view,label,(10,46),0,0.93,(40,190,255),2)
            cv2.putText(view,opt.mode+"   B: exit",(14,293),0,0.65,(255,255,255),1)
            cv2.imshow("M10",view)
            if cv2.waitKey(5) & 255 in (27, ord("b"), ord("B"), ord("q")):
                break
    finally:
        cap.release()
        cv2.destroyAllWindows()

if __name__ == "__main__":
    main()

