# Episode 28 · fifty English sentences with German and Persian translations (written for the
# course; have a native speaker check them), and a folder of your own photos.
import glob
import json
from helpers import HERE
_par = json.loads((HERE.parent / "data" / "parallel_en_de_fa.json").read_text(encoding="utf-8"))
english, german, persian = _par["en"], _par["de"], _par["fa"]
import os, shutil
os.makedirs("photos", exist_ok=True)                 # short relative paths in the printed output
for _p in glob.glob(str(HERE.parent / "assets" / "photos" / "*.jp*g")):
    shutil.copy(_p, "photos")
photo_paths = sorted(glob.glob("photos/*.jp*g"))
if not photo_paths:
    raise FileNotFoundError("Put a few of your own .jpg photos in notebooks/assets/photos/ "
                            "(include one of a dog in snow) and run this cell again.")
