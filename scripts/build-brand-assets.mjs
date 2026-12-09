import { mkdir, readFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import sharp from 'sharp'

// The imagegen masters are kept outside public/ so visitors download only optimized assets.
// Run with: node scripts/build-brand-assets.mjs
const root = fileURLToPath(new URL('../', import.meta.url))
const source = (name) => resolve(root, 'src/assets/brand', name)
const destination = (name) => resolve(root, name)

async function saveImage(input, path, width, height, format = 'png') {
  const target = destination(path)
  await mkdir(dirname(target), { recursive: true })
  await sharp(input)
    .rotate()
    .resize(width, height, { fit: 'cover', position: 'centre' })
    .toFormat(format, format === 'webp' ? { quality: 88 } : { compressionLevel: 9 })
    .toFile(target)
  console.log(`${path}: ${width}x${height}`)
}

const avatar = await readFile(source('avatar-master.png'))
const social = await readFile(source('social-card-master.png'))

await saveImage(avatar, 'src/assets/avatar-brand.webp', 512, 512, 'webp')
await saveImage(avatar, 'public/images/avatar.png', 512, 512)
await saveImage(social, 'public/images/social-card.png', 1200, 630)
