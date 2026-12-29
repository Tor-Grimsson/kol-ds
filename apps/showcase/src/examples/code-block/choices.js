const LANGUAGES = [{ value: 'markdown', label: 'Markdown' }, { value: 'jsx', label: 'JSX' }, { value: 'bash', label: 'Bash' }, { value: 'zsh', label: 'Zsh' }, { value: 'javascript', label: 'JavaScript' }, { value: 'typescript', label: 'TypeScript' }, { value: 'python', label: 'Python' }, { value: 'cpp', label: 'C++' }, { value: 'go', label: 'Go' }, { value: 'rust', label: 'Rust' }]

export default {
  languages: [{ name: 'language', label: 'Language', options: LANGUAGES, default: 'markdown' }],
}
