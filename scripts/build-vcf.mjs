// Builds the digital business card assets from src/assets/mark-portrait-full.jpg (the uncropped
// portrait, with room above the head):
//   src/assets/mark-headshot.jpg  square head-and-shoulders crop, used by /card
//   public/mark.vcf               vCard 3.0 with an embedded 240px photo, the same crop
// Run: node scripts/build-vcf.mjs   (re-run after changing the portrait or any contact detail below)
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const portrait = new URL('src/assets/mark-portrait-full.jpg', root);

const contact = {
  first: 'Mark',
  last: 'Immler',
  org: 'Dapper AV Solutions',
  title: 'Owner & Lead Integrator',
  tel: '+19728241303',
  email: 'mark@dapperav.com',
  url: 'https://dapperav.com',
  city: 'Richmond',
  region: 'TX',
  country: 'US',
  note: 'AV, Wi-Fi, cameras, cabling and managed IT for homes and businesses across Fort Bend County. Free site surveys: dapperav.com/quote',
};

// 1. Head-and-shoulders square from the 1333x2000 portrait: about 100px of headroom above the hair,
//    centered on the face, down to the chest, so a circle (on /card and in a phone's contacts) keeps the whole head.
const crop = { left: 470, top: 40, width: 820, height: 820 };
const src = sharp(portrait.pathname.replace(/^\/(\w:)/, '$1'));
const headshot = await src.clone().extract(crop).resize(900, 900).jpeg({ quality: 86, mozjpeg: true }).toBuffer();
await writeFile(new URL('src/assets/mark-headshot.jpg', root), headshot);

// 2. vCard photo: the same square at 240px
const photo = await sharp(headshot).resize(240, 240).jpeg({ quality: 82, mozjpeg: true }).toBuffer();

// vCard text values escape \ , ; and newlines; long lines fold at 75 octets with CRLF + space
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;').replace(/\n/g, '\\n');
const fold = (line) => {
  const out = [];
  for (let i = 0; i < line.length; i += i === 0 ? 75 : 74) out.push((i === 0 ? '' : ' ') + line.slice(i, i === 0 ? 75 : i + 74));
  return out.join('\r\n');
};
const c = contact;
const lines = [
  'BEGIN:VCARD',
  'VERSION:3.0',
  `N:${esc(c.last)};${esc(c.first)};;;`,
  `FN:${esc(`${c.first} ${c.last}`)}`,
  `ORG:${esc(c.org)}`,
  `TITLE:${esc(c.title)}`,
  `TEL;TYPE=CELL,VOICE:${c.tel}`,
  `EMAIL;TYPE=INTERNET,WORK:${c.email}`,
  `URL:${c.url}`,
  `ADR;TYPE=WORK:;;;${esc(c.city)};${esc(c.region)};;${esc(c.country)}`,
  `NOTE:${esc(c.note)}`,
  `PHOTO;ENCODING=b;TYPE=JPEG:${photo.toString('base64')}`,
  'END:VCARD',
];
const vcf = lines.map(fold).join('\r\n') + '\r\n';
await writeFile(new URL('public/mark.vcf', root), vcf, 'utf8');

// self-check: CRLF only, no line over 75 octets, one card
console.assert(!/[^\r]\n/.test(vcf), 'vcf has bare LF');
console.assert(vcf.split('\r\n').every((l) => Buffer.byteLength(l) <= 75), 'vcf line over 75 octets');
console.log(`mark-headshot.jpg ${headshot.length} B, mark.vcf ${vcf.length} B (photo ${photo.length} B)`);
