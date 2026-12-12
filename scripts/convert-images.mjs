import { readFile, readdir, writeFile } from "node:fs/promises"
import { extname, join, relative } from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"

const root = fileURLToPath(new URL("../public/work/", import.meta.url))
const entries = await readdir(root, { recursive: true, withFileTypes: true })
const sources = entries
  .filter((entry) => entry.isFile() && /\.(png|jpg)$/i.test(entry.name))
  .map((entry) => join(entry.parentPath, entry.name))
  .sort()

const jpgStems = new Set(
  sources.filter((source) => /\.jpg$/i.test(source)).map((source) => source.slice(0, -4).toLowerCase()),
)
const targets = new Set()
const conversions = sources.map((source) => {
  const extension = extname(source).toLowerCase()
  const stem = source.slice(0, -extension.length)
  // Keep the JPG's plain basename when both formats share a stem.
  const suffix = extension === ".png" && jpgStems.has(stem.toLowerCase()) ? "-png" : ""
  const target = `${stem}${suffix}.webp`
  const key = target.toLowerCase()
  if (targets.has(key)) throw new Error(`Multiple sources map to ${target}`)
  targets.add(key)
  return { source, target }
})

for (const { source, target } of conversions) {
  const { data, info } = await sharp(source)
    .autoOrient()
    .resize({ width: 2560, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer({ resolveWithObject: true })

  try {
    await writeFile(target, data, { flag: "wx" })
  } catch (error) {
    if (error.code !== "EEXIST") throw error
    // Allow a retry after a partial run without overwriting a different image.
    if (!(await readFile(target)).equals(data)) {
      throw new Error(`Output already exists with different content: ${target}`)
    }
  }
  console.log(`${relative(root, source)} -> ${relative(root, target)} (${info.width}x${info.height}, ${info.size} bytes)`)
}

console.log(`Converted ${conversions.length} images. Originals are available until references are migrated.`)
