import { promises as fs } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const source = path.join(root, 'dist', '404', 'index.html')
const target = path.join(root, 'dist', '404.html')

try {
  await fs.copyFile(source, target)
  console.log('已生成 dist/404.html')
} catch (error) {
  console.warn(`未能生成 404.html：${error.message}`)
}
