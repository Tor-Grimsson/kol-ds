import { BlockType } from '@kolkrabbi/kol-styleguide'

export const stage = 'full'

const SAMPLE = 'The quick brown fox'

export default function BlockTypePreview() {
  return (
    <div className="flex flex-col gap-8 text-auto">
      {/* Display — Special Gothic Bold, large */}
      <BlockType text={SAMPLE} cut="base" weight={700} size={72} lineHeight={1} />

      {/* Heading — width 125, medium, tracked out */}
      <BlockType text={SAMPLE} width={125} weight={500} size={40} tracking={0.02} lineHeight={1.1} />

      {/* Body — width 75, regular, wraps */}
      <BlockType
        text="The quick brown fox jumps over the lazy dog. Body copy at reading size, wrapping across lines."
        width={75}
        weight={400}
        size={20}
        lineHeight={1.5}
      />

      {/* Mono — JetBrains Mono, single line */}
      <BlockType text="const fox = () => jump()" cut="mono" weight={400} size={18} lineHeight={1.4} />

      {/* Outlined display — stroke only, no fill weight change */}
      <BlockType text="KOL" cut="base" weight={700} size={80} strokeWidth={2} strokeColor="#AD5038" color="transparent" />
    </div>
  )
}
