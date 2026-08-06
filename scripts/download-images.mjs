import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = resolve(ROOT, "src", "assets", "images");

const u = (id, w) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&fit=crop&fm=jpg`;
const px = (id, w) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const MANIFEST = [
  ["hero.jpg", u("1540497077202-7c8a3999166f", 2200)],
  ["about.jpg", u("1571902943202-507ec2618e8f", 1600)],
  ["about-2.jpg", u("1518459031867-a89b944bffe4", 1400)],
  ["classes/crossfit.jpg", u("1581009146145-b5ef050c2e1e", 1200)],
  ["classes/hiit.jpg", u("1571019613454-1cb2f99b2d8b", 1200)],
  ["classes/yoga.jpg", u("1544367567-0f2fcb009e0b", 1200)],
  ["classes/pilates.jpg", u("1552674605-db6ffd4facb5", 1200)],
  ["classes/box.jpg", u("1550345332-09e3ac987658", 1200)],
  ["classes/spinning.jpg", px("3184360", 1200)],
  ["classes/funcional.jpg", u("1574680096145-d05b474e2155", 1200)],
  ["classes/fuerza.jpg", u("1526506118085-60ce8714f8c5", 1200)],
  ["gallery/gallery-1.jpg", u("1534438327276-14e5300c3a48", 1200)],
  ["gallery/gallery-2.jpg", u("1599058917212-d750089bc07e", 1200)],
  ["gallery/gallery-3.jpg", u("1576678927484-cc907957088c", 1200)],
  ["gallery/gallery-4.jpg", u("1517836357463-d25dfeac3438", 1200)],
  ["gallery/gallery-5.jpg", u("1583454110551-21f2fa2afe61", 1200)],
  ["gallery/gallery-6.jpg", u("1558611848-73f7eb4001a1", 1200)],
  ["gallery/gallery-7.jpg", u("1593079831268-3381b0db4a77", 1200)],
  ["gallery/gallery-8.jpg", u("1571731956672-f2b94d7dd0cb", 1200)],
  ["trainers/trainer-1.jpg", u("1584735935682-2f2b69dff9d2", 1200)],
  ["trainers/trainer-2.jpg", u("1517963879433-6ad2b056d712", 1200)],
  ["trainers/trainer-3.jpg", u("1541534741688-6078c6bfb5c5", 1200)],
  ["trainers/trainer-4.jpg", u("1518611012118-696072aa579a", 1200)],
  ["og.jpg", u("1540497077202-7c8a3999166f", 1200)],
];

const ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#08080a"/>
  <path d="M22 14l-10 20h8l-4 16 20-26h-9l9-10z" fill="#e11d48"/>
</svg>`;

async function download(url, file) {
  const target = resolve(OUT, file);
  await mkdir(dirname(target), { recursive: true });
  const res = await fetch(url, { signal: AbortSignal.timeout(60000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(target, buf);
  console.log(`OK ${file} (${(buf.length / 1024).toFixed(0)}KB)`);
}

let failed = 0;
for (const [file, url] of MANIFEST) {
  try {
    await download(url, file);
  } catch (err) {
    failed++;
    console.error(`FAIL ${file}: ${err.message}`);
  }
}

try {
  await sharp(Buffer.from(ICON_SVG)).resize(180, 180).png().toFile(resolve(ROOT, "src", "app", "apple-icon.png"));
  console.log("OK apple-icon.png");
} catch (err) {
  console.error("FAIL apple-icon.png:", err.message);
}

console.log(failed ? `DONE with ${failed} failures` : "DONE all images");
process.exit(failed ? 1 : 0);
