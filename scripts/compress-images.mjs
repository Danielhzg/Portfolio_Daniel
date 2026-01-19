import fs from 'fs/promises'
import path from 'path'
import sharp from 'sharp'

const targets = [
  // Certificates
  'public/sertifikasi/Full stack coursera.jpeg',
  'public/sertifikasi/Mobile APP(sanbercode)_page-0001.jpg',
  'public/sertifikasi/Google Data Analytics.jpeg',
  'public/sertifikasi/Machine Learning.jpeg',
  'public/sertifikasi/pyhton udemy_page-0001.jpg',
  'public/sertifikasi/daniel-ginting-certificate intro data analytics_page-0001.jpg',
  'public/sertifikasi/GOOGA252040126-Daniel Haganta Ginting_page-0001.jpg',
  'public/sertifikasi/pyhton for data science_page-0001.jpg',
  'public/sertifikasi/SQL(udemy)_page-0001.jpg',
  'public/sertifikasi/html & css udemy_page-0001.jpg',
  'public/sertifikasi/html_page-0001.jpg',
  // Projects
  'public/Bloom_bouqet poster.png',
  'public/golden_spoon.png',
  'public/Tv-kita.png',
  'public/MyDiary.png',
  'public/gliomaNet.png',
  'public/Smartwaste_Application.png',
  'public/TepiDanauBistro.png'
]

const outputFor = (inputPath) => {
  const dir = path.dirname(inputPath)
  const base = path.basename(inputPath, path.extname(inputPath))
  return path.join(dir, `${base}.webp`)
}

const formatSize = (bytes) => `${(bytes / 1024).toFixed(1)}KB`

const compress = async (inputPath) => {
  const outputPath = outputFor(inputPath)
  const before = await fs.stat(inputPath)

  await sharp(inputPath)
    .webp({ quality: 72, effort: 6 })
    .toFile(outputPath)

  const after = await fs.stat(outputPath)
  console.log(`${inputPath} -> ${outputPath}: ${formatSize(before.size)} -> ${formatSize(after.size)}`)
}

const run = async () => {
  for (const target of targets) {
    try {
      await compress(target)
    } catch (err) {
      console.error(`Failed to compress ${target}:`, err.message)
      process.exitCode = 1
    }
  }
}

run()
