import sharp from 'sharp'
const src = process.argv[2]
const out = process.argv[3]
const big = await sharp(src).flatten({ background: '#fff' }).resize({ width: 1200, kernel: 'lanczos3' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
const { data, info } = big
for (let i = 0; i < data.length; i += 4) {
  const r = data[i], g = data[i + 1], b = data[i + 2]
  // color-to-alpha: white becomes fully transparent
  const a = 255 - Math.min(r, g, b)
  if (a < 6) { data[i] = data[i + 1] = data[i + 2] = 0; data[i + 3] = 0; continue }
  const k = 255 / a
  data[i] = Math.max(0, Math.min(255, 255 - (255 - r) * k))
  data[i + 1] = Math.max(0, Math.min(255, 255 - (255 - g) * k))
  data[i + 2] = Math.max(0, Math.min(255, 255 - (255 - b) * k))
  data[i + 3] = a
}
await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).trim().png({ compressionLevel: 9 }).toFile(out)
const m = await sharp(out).metadata()
console.log(m.width, m.height, m.hasAlpha)
