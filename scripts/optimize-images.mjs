
import sharp from 'sharp'
import fs from 'node:fs'
import path from 'node:path'

const DIR = 'public/projects'
const WIDTH = 640
const QUALITY = 72

const files = fs.readdirSync(DIR).filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
let before = 0
let after = 0

for (const f of files) {
  const src = path.join(DIR, f)
  const out = path.join(DIR, path.parse(f).name + '.webp')
  const input = fs.readFileSync(src) 
  const meta = await sharp(input).metadata()
  const buf = await sharp(input)
    .resize({ width: Math.min(WIDTH, meta.width), withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 5 })
    .toBuffer()
  if (/\.webp$/i.test(f) && buf.length >= input.length) {
    console.log(`= ${f}: already small (${(input.length / 1024).toFixed(0)} KB)`)
    before += input.length
    after += input.length
    continue
  }
  fs.writeFileSync(out, buf)
  before += input.length
  after += buf.length
  console.log(`✔ ${f} → ${path.basename(out)}  ${(input.length / 1024).toFixed(0)} KB → ${(buf.length / 1024).toFixed(0)} KB  (${meta.width}×${meta.height} → ${Math.min(WIDTH, meta.width)} wide)`)
}
console.log(`\nالمجموع: ${(before / 1048576).toFixed(1)} MB → ${(after / 1048576).toFixed(1)} MB`)
console.log('بعد كده امسحي ملفات الـ PNG القديمة، وتأكدي إن img في src/data.js بتنتهي بـ .webp')