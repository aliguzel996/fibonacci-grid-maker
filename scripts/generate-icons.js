const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const pngToIcoModule = require("png-to-ico");
const pngToIco = pngToIcoModule.default || pngToIcoModule;

const root = path.resolve(__dirname, "..");
const source = path.join(root, "favicon.svg");
const iconDir = path.join(root, "build", "icons");
const sizes = [16, 24, 32, 48, 64, 128, 256];

async function main() {
  fs.mkdirSync(iconDir, { recursive: true });

  const pngFiles = [];
  for (const size of sizes) {
    const file = path.join(iconDir, `icon-${size}.png`);
    await sharp(source)
      .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(file);
    pngFiles.push(file);
  }

  const ico = await pngToIco(pngFiles);
  fs.writeFileSync(path.join(iconDir, "icon.ico"), ico);
  console.log(`Icons generated in ${iconDir}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
