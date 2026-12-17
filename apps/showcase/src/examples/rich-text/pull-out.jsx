export const title = 'Pull-out'
export const text = 'A line lifted out of the text, between two rules, to stop the eye.'

export default function RichTextPullOut() {
  return (
    <div className="kol-prose w-full max-w-md">
      <p>The room was small enough that every print had to earn its wall.</p>
      <p className="kol-prose-pullout kol-mono-12 font-medium tracking-widest text-body">Every print had to earn its wall</p>
      <p>Seven made it. The rest went back in the box.</p>
    </div>
  )
}
