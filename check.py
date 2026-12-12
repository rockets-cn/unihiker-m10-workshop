"""Run on the M10. Read-only, no camera frames captured."""
import glob, importlib, os, sys
from pathlib import Path
print(sys.version, "DISPLAY", os.getenv("DISPLAY"), "video", glob.glob("/dev/video*"))
for module in ("unihiker", "pinpong", "cv2"):
    try:
        m = importlib.import_module(module)
        print(module, getattr(m, "__version__", "import OK"))
        if module == "cv2":
            xml = Path(__file__).with_name("haarcascade_frontalface_default.xml")
            print("bundled detector ready:", xml.is_file() and not m.CascadeClassifier(str(xml)).empty())
    except Exception as exc:
        print(module, str(exc))
