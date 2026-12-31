// Blog images: one source photo -> assets/blog/<name>-{640,1280}.webp (and <name>-og.jpg with --og).
// Name the file after what a person would search for. --ai marks an AI-generated picture in its metadata.
// Usage: node scripts/blog-images.mjs <source> <name> "<description>" [--ratio=4:5] [--og] [--ai]
import { execFileSync } from "node:child_process";
import { mkdir, rm, writeFile } from "node:fs/promises";
import sharp from "sharp";

const [source, name, description, ...flags] = process.argv.slice(2);
if (!source || !name || !description) throw new Error("usage: blog-images.mjs <source> <name> <description>");
const [rw, rh] = (flags.find((f) => f.startsWith("--ratio="))?.slice(8) || "4:5").split(":").map(Number);
const dir = new URL("../assets/blog/", import.meta.url).pathname;
await mkdir(dir, { recursive: true });
const exif = { IFD0: { ImageDescription: description, Copyright: "CarvCAM (carvcam.com)", Artist: "CarvCAM" } };
const xml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const li = (t) => `<rdf:Alt><rdf:li xml:lang="x-default">${xml(t)}</rdf:li></rdf:Alt>`;
const ai = flags.includes("--ai") ? "<Iptc4xmpExt:DigitalSourceType>http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia</Iptc4xmpExt:DigitalSourceType>" : "";
const xmp = `${dir}.xmp`;
await writeFile(xmp, `<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/" xmlns:Iptc4xmpExt="http://iptc.org/std/Iptc4xmpExt/2008-02-29/"><dc:description>${li(description)}</dc:description><dc:rights>${li("CarvCAM (carvcam.com)")}</dc:rights><photoshop:Credit>CarvCAM</photoshop:Credit>${ai}</rdf:Description></rdf:RDF></x:xmpmeta>`);
for (const w of [640, 1280]) {
  const out = `${dir}${name}-${w}.webp`;
  await sharp(source).resize(w, Math.round((w * rh) / rw), { fit: "cover" }).withExif(exif).webp({ quality: 80 }).toFile(out);
  execFileSync("webpmux", ["-set", "xmp", xmp, out, "-o", out]);
}
if (flags.includes("--og")) await sharp(source).resize(1200, 630, { fit: "cover" }).withExif(exif).jpeg({ quality: 82 }).toFile(`${dir}${name}-og.jpg`);
await rm(xmp);
