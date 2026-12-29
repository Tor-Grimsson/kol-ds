import { CodeBlock } from '@kolkrabbi/kol-component'

export const title = 'Languages'
export const text = 'Ten languages are colored. Pick one to see it.'
export const fill = true
export const height = 384

const LANGUAGES = {
  markdown: { filename: 'README.md', language: 'markdown', code: `# The prints

Seven photographs from the **small room**, printed on cotton paper.

- 40 by 50, signed
- Shipped flat, in a [box](https://example.com/box)

> Each one is printed when it is ordered.

\`pnpm dev\` starts the shop.` },
  jsx: { filename: 'Save.jsx', language: 'jsx', code: `import { Button } from '@kolkrabbi/kol-component'

export default function Example({ onSave, saving }) {
  return (
    <Button variant="inverse" disabled={saving} onClick={onSave}>
      {saving ? 'Saving' : 'Save'}
    </Button>
  )
}` },
  bash: { filename: 'export.sh', language: 'bash', code: `#!/usr/bin/env bash
set -euo pipefail

for f in prints/*.tif; do
  name="$(basename "$f" .tif)"
  magick "$f" -resize 2400x -quality 86 "web/$name.jpg"
  echo "done: $name"
done` },
  zsh: { filename: '.zshrc', language: 'zsh', code: `# ~/.zshrc
export EDITOR=nvim
path=(~/.local/bin $path)

alias ll='eza -la --git'

proj() { cd ~/dev/projects/\${1:-kol-ds-ui} && ls }

autoload -Uz compinit && compinit` },
  javascript: { filename: 'prints.js', language: 'js', code: `const prints = await fetch('/api/prints').then((r) => r.json())

export const unsold = prints
  .filter((p) => !p.sold)
  .map(({ id, title, price }) => ({ id, title, price: price / 100 }))

console.log(\`\${unsold.length} prints left\`)` },
  typescript: { filename: 'total.ts', language: 'ts', code: `type Size = 'sm' | 'md' | 'lg'

interface Print {
  id: string
  title: string
  size: Size
  price: number
}

export function total(prints: Print[], size?: Size): number {
  return prints
    .filter((p) => !size || p.size === size)
    .reduce((sum, p) => sum + p.price, 0)
}` },
  python: { filename: 'export.py', language: 'python', code: `from pathlib import Path
from PIL import Image

SIZES = {"sm": 800, "md": 1600, "lg": 2400}


def export(src: Path, out: Path) -> None:
    """Writes one JPEG per size beside the others."""
    with Image.open(src) as im:
        for name, width in SIZES.items():
            h = round(im.height * width / im.width)
            im.resize((width, h)).save(out / f"{src.stem}-{name}.jpg", quality=86)` },
  cpp: { filename: 'total.cpp', language: 'c++', code: `#include <iostream>
#include <vector>

struct Print {
  std::string title;
  int price;
};

int main() {
  std::vector<Print> prints{{"Harbour", 120}, {"Dawn", 90}};
  int sum = 0;
  for (const auto& p : prints) sum += p.price;
  std::cout << "Total: " << sum << "\\n";
  return 0;
}` },
  go: { filename: 'main.go', language: 'go', code: `package main

import (
	"fmt"
	"net/http"
)

func main() {
	http.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintln(w, "ok")
	})
	http.ListenAndServe(":8080", nil)
}` },
  rust: { filename: 'main.rs', language: 'rust', code: `#[derive(Debug)]
struct Print {
    title: String,
    price: u32,
}

fn main() {
    let prints = vec![
        Print { title: "Harbour".into(), price: 120 },
        Print { title: "Dawn".into(), price: 90 },
    ];
    let total: u32 = prints.iter().map(|p| p.price).sum();
    println!("{} prints, {} in all", prints.len(), total);
}` },
}

export default function Example({ language = 'markdown' }) {
  const lang = LANGUAGES[language]
  return (
    <div className="flex min-w-0 flex-1 flex-col self-stretch bg-(--kol-codeblock-bg)">
      <CodeBlock bare fold={false} filename={lang.filename} language={lang.language} code={lang.code} />
    </div>
  )
}
