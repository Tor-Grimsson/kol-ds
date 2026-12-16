import { useContext } from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneLight, oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { CanvasTheme } from './settings.js'
import { useTheme } from '@kolkrabbi/kol-framework/src/theme.js'
export const useCodeTheme = () => { const { theme } = useTheme(); return useContext(CanvasTheme) ?? theme }

const flat = (theme) => ({
  ...theme,
  'pre[class*="language-"]': { ...theme['pre[class*="language-"]'], background: 'transparent', margin: 0, padding: 0, textShadow: 'none', fontSize: '13px', lineHeight: '1.7' },
  'code[class*="language-"]': { ...theme['code[class*="language-"]'], background: 'transparent', textShadow: 'none', fontFamily: 'var(--kol-font-family-mono), ui-monospace, monospace', fontSize: '13px' },
})
const LIGHT = flat(oneLight)
const DARK = flat(oneDark)

export function fenceOf(children) {
  const code = Array.isArray(children) ? children[0] : children
  const language = /language-([\w-]+)/.exec(code?.props?.className ?? '')?.[1]
  if (!language) return null
  const text = [].concat(code.props.children ?? '').join('').replace(/\n$/, '')
  return { language, code: text }
}

export const CODE_LANGS = [['js', 'javascript', 'JavaScript'], ['jsx', 'jsx', 'JSX'], ['ts', 'typescript', 'TypeScript'], ['json', 'json', 'JSON'], ['css', 'css', 'CSS'], ['py', 'python', 'Python'], ['sh', 'bash', 'Shell'], ['yaml', 'yaml', 'YAML']]
export const prismOf = (ext) => CODE_LANGS.find(([e]) => e === ext)?.[1] ?? ext

export function CodeLine({ language, line }) {
  const theme = useCodeTheme()
  const style = theme === 'dark' ? DARK : LIGHT
  return (
    <SyntaxHighlighter language={language} style={style} PreTag="span" CodeTag="span"
      customStyle={{ background: 'transparent', padding: 0, margin: 0, fontSize: 'inherit', lineHeight: 'inherit', whiteSpace: 'pre-wrap', wordBreak: 'break-word', display: 'inline' }}
      codeTagProps={{ style: { fontFamily: 'inherit', fontSize: 'inherit', lineHeight: 'inherit', whiteSpace: 'pre-wrap', background: 'transparent' } }}>
      {line}
    </SyntaxHighlighter>
  )
}
