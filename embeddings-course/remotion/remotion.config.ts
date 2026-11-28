// Render settings from guide 3.10, Step 5. Video 1920×1080, 30 fps, h264, CRF 18.
import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(95);
Config.setCodec("h264");
Config.setCrf(18);
Config.setPixelFormat("yuv420p");
Config.setOverwriteOutput(true);
// Use a local Chrome if you have one (e.g. REMOTION_CHROME=/path/to/chrome-headless-shell).
if (process.env.REMOTION_CHROME) {
  Config.setBrowserExecutable(process.env.REMOTION_CHROME);
}
