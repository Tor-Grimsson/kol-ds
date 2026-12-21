/** Puts text on the clipboard. Rejects when the browser refuses, so a Button's tick stays away. */
export const copyText = async (text) => { await navigator.clipboard.writeText(String(text ?? '')) }
