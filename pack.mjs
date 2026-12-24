import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
const read = (p) => readFileSync('dist/' + p, 'utf8')
const html = read('index.html')
  .replace(
    /<script[^>]+src="\.\/([^"]+)"[^>]*><\/script>/,
    (_, p) => '<script type="module">' + read(p) + '</script>',
  )
  .replace(/<link[^>]+href="\.\/([^"]+)"[^>]*>/, (_, p) => '<style>' + read(p) + '</style>')
mkdirSync('docs', { recursive: true })
writeFileSync('docs/index.html', html)
