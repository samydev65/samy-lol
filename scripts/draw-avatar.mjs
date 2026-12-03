// Renders my low-poly avatar (lib/avatar.js) to PNG:
//   public/me.png  – used for link previews
//   app/icon.png   – the browser tab icon (a crop of the head)
// Run with: npm run avatar
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { AV_W, AV_H, avatarSVG } from "../lib/avatar.js";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const svg = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${AV_W} ${AV_H}" width="${AV_W * 2}" height="${AV_H * 2}">${avatarSVG("png")}</svg>`
);

const me = path.join(root, "public", "me.png");
await sharp(svg, { density: 300 }).resize(AV_W * 2, AV_H * 2).png().toFile(me);
console.log("Saved", me);

const icon = path.join(root, "app", "icon.png");
const full = await sharp(svg, { density: 300 }).resize(AV_W * 2, AV_H * 2).png().toBuffer();
await sharp(full)
  .extract({ left: 52, top: 52, width: 296, height: 296 })
  .resize(256, 256)
  .png()
  .toFile(icon);
console.log("Saved", icon);
