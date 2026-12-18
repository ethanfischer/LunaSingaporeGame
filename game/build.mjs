import { build } from 'esbuild'
import { readFileSync as read, writeFileSync } from 'node:fs'

const {
  outputFiles: [bundle],
} = await build({
  entryPoints: ['main.js'],
  bundle: true,
  minify: true,
  write: false,
  target: 'es2020',
  legalComments: 'inline',
})
const font = 'node_modules/@fontsource/fredoka/'
const html = read('template.html', 'utf8')
  .replace('FONT_DATA', read(font + 'files/fredoka-latin-700-normal.woff2').toString('base64'))
  .replace('LICENSES', () =>
    ['node_modules/three/LICENSE', font + 'LICENSE'].map((p) => read(p, 'utf8')).join('\n')
  )
  .replace('GAME_SCRIPT', () => bundle.text.replaceAll('</script', '<\\/script'))
writeFileSync('../index.html', html)
