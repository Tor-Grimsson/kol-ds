import { useId } from 'react'
import { polar } from '@kolkrabbi/kol-component/utilities/Lights'

/** The drawings of ControlKnob's looks, from the approved page `/demo/button`, line for line. */

/** A knob is black with a white mark, or grey with a black one. Each part runs from its color at the top to its color at the bottom, and the light stays put while the knob turns. */
export const TONES = {
  dark: { mark: '#ffffff', skirt: ['#3d3d3d', '#111111'], top: ['#262626', '#404040'], grip: ['#4a4a4a', '#1a1a1a'], well: '#0b0b0b', rim: 0.3, shadow: 0.55 },
  light: { mark: '#141414', skirt: ['#ffffff', '#bdbdbd'], top: ['#dedede', '#ffffff'], grip: ['#ffffff', '#cfcfcf'], well: '#9a9a9a', rim: 0.9, shadow: 0.45 },
}
/** A size is the round part of the knob. The bar and the chicken head reach past it. On flat and cap the part you hold sits inside it. */
export const KNOB_PX = { xs: 24, md: 40, lg: 64 }
export const HELD_PX = { xs: 16, md: 24, lg: 40 }

/** A dark mark on a light knob looks thinner than a light one on dark, so it is drawn this much thicker. */
export const DARK_MARK = 1.2
export function KnobShape({ variant, size, pointer: mark = 'line', tone, turn, color, glow }) {
  const id = useId()
  const r = KNOB_PX[size] / 2
  const held = HELD_PX[size] / KNOB_PX[size]
  const look = variant !== 'cap' && color ? { ...TONES[tone], mark: color } : TONES[tone]
  const fill = (name) => `url(#${id}${name})`
  const shade = (name, [from, to], half) => <linearGradient id={id + name} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={-half} y2={half}><stop stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient>
  const edge = Math.max(0.75, r * 0.035)
  const thick = tone === 'light' ? DARK_MARK : 1
  const weight = Math.max(2, r * 0.15) * thick
  const dot = (at) => <circle cy={-r * at} r={Math.max(1.25, r * 0.09) * thick} fill={look.mark} />
  const defs = (
    <defs>
      <linearGradient id={`${id}rim`} x1="0" x2="0" y1="0" y2="1"><stop stopColor="#fff" stopOpacity={look.rim} /><stop offset="0.6" stopColor="#fff" stopOpacity="0" /></linearGradient>
      {shade('plate', tone === 'light' ? ['#aaaaaa', '#7c7c7c'] : ['#454545', '#323232'], r)}
      <linearGradient id={`${id}collar`} x1="0" x2="0" y1="0" y2="1"><stop stopColor="#fff" stopOpacity={tone === 'light' ? 0.85 : 0.5} /><stop offset="0.35" stopColor="#fff" stopOpacity="0" /></linearGradient>
      <radialGradient id={`${id}cast`}><stop offset="0.6" stopColor="#000" stopOpacity={tone === 'light' ? 0.5 : 0.7} /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
      <linearGradient id={`${id}mark`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={-r * 0.97} y2={-r * 0.12}><stop stopColor={look.mark} /><stop offset="0.12" stopColor={look.mark} /><stop offset={(0.94 - held) / 0.85} stopColor={look.mark} stopOpacity="0.5" /><stop offset={(1.04 - held) / 0.85} stopColor={look.mark} /></linearGradient>
      <radialGradient id={`${id}shadow`}><stop offset="0.7" stopColor="#000" stopOpacity={look.shadow} /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
    </defs>
  )
  const shadow = (size) => <circle cy={r * 0.12} r={r * size} fill={fill('shadow')} />
  const turned = (children) => <g transform={`rotate(${turn})`}>{children}</g>
  if (variant === 'bar') return <KnobBar r={r} turn={turn} light={tone === 'light'} mark={look.mark} glow={glow} />
  if (variant === 'cap') {
    const light = tone === 'light'
    return (
      <>{defs}{shadow(1.12)}
        <circle r={r} fill={fill('plate')} /><circle r={r - edge / 2} fill="none" stroke={fill('rim')} strokeWidth={edge} />
        <circle cy={r * 0.2} r={r * held * 1.23} fill={fill('cast')} />
        <circle r={r * held} fill={light ? '#828282' : '#161616'} /><circle r={r * (held - 0.015)} fill="none" stroke={fill('collar')} strokeWidth={r * 0.05} />
        <circle r={r * held * 0.86} fill={light ? '#434343' : '#050505'} />
        <circle r={r * held * 0.8} fill={color ?? (light ? '#a0a0a0' : '#2e2e2e')} /><circle r={r * held * 0.8 - edge / 2} fill="none" stroke={fill('rim')} strokeWidth={edge} />
        {turned(<><line y1={-r * 0.93} y2={-r * (held + 0.06)} stroke={look.mark} strokeWidth={Math.max(1.25, r * 0.06) * thick} strokeLinecap="round" /><circle cy={-r * 0.33} r={Math.max(1, r * 0.06) * (color ? 1 : thick)} fill={color ? '#fff' : look.mark} /></>)}
      </>
    )
  }
  if (variant === 'chickenhead') return <KnobChickenHead r={r} turn={turn} light={tone === 'light'} mark={look.mark} glow={glow} />
  if (variant === 'scalloped') return <KnobGrip r={r} turn={turn} light={tone === 'light'} mark={look.mark} glow={glow} />
  return (
    <>{defs}
      {tone === 'light' && shadow(1.12)}
      <KnobFlat r={r} held={held} light={tone === 'light'} />
      {turned(<>{glow && <MarkGlow r={r} from={mark === 'dot' ? held - 0.17 : 0.9} to={mark === 'dot' ? held - 0.17 : 0.19} width={0.15} color={look.mark} />}{mark === 'dot' ? dot(held - 0.17) : <line y1={-r * 0.97} y2={-r * 0.12} stroke={fill('mark')} strokeWidth={weight} />}{glow && <MarkGlow r={r} from={mark === 'dot' ? held - 0.17 : 0.9} to={mark === 'dot' ? held - 0.17 : 0.19} width={0.15} color={look.mark} hot />}</>)}
    </>
  )
}

/** Light from the indicator: a halo drawn under it, and with `hot` a lighter middle drawn over it. Both run from `from` to `to`, in shares of r. */
function MarkGlow({ r, from, to, width, color, hot }) {
  const id = useId()
  const line = (name, far, w, opacity, stroke = color) => (
    <>
      <defs><filter id={id + name} filterUnits="userSpaceOnUse" x={-r * 2} y={-r * 3} width={r * 4} height={r * 4}><feGaussianBlur stdDeviation={r * far} /></filter></defs>
      <line y1={-r * from} y2={-r * to} stroke={stroke} strokeWidth={r * width * w} strokeLinecap="round" strokeOpacity={opacity} filter={`url(#${id}${name})`} />
    </>
  )
  if (hot) return line('hot', 0.015, 0.4, 0.34, `color-mix(in oklab, ${color} 35%, white)`)
  return <>{line('wide', 0.11, 2.4, 0.28)}{line('near', 0.065, 1.35, 0.51)}</>
}

/** The flat knob without its indicator: the ring is lit from above around the middle and has a deep shadow below it. */
function KnobFlat({ r, held, light }) {
  const id = useId()
  const fill = (name) => `url(#${id}${name})`
  const hair = Math.max(0.5, r * 0.022)
  const up = (name, stops) => <linearGradient id={id + name} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={-r} y2={r}>{stops.map(([y, color, opacity = 1]) => <stop key={y} offset={(y + 1) / 2} stopColor={color} stopOpacity={opacity} />)}</linearGradient>
  const out = (name, color, stops) => <radialGradient id={id + name} gradientUnits="userSpaceOnUse" cx="0" cy="0" r={r}>{stops.map(([far, opacity]) => <stop key={far} offset={far} stopColor={color} stopOpacity={opacity} />)}</radialGradient>
  const by = (name, stops) => <>{up(`${name}by`, stops.map(([y, v]) => [y, '#fff', v]))}<mask id={id + name} maskUnits="userSpaceOnUse" x={-r} y={-r} width={r * 2} height={r * 2}><rect x={-r} y={-r} width={r * 2} height={r * 2} fill={fill(`${name}by`)} /></mask></>
  const edge = (far, name) => <circle r={r * far - hair / 2} fill="none" stroke={fill(name)} strokeWidth={hair} />
  const k = light ? 2.3 : 1
  const d = light ? 0.55 : 1
  return (
    <>
      <defs>
        {out('glow', '#fff', [[held, 0.31 * k], [0.7, 0.21 * k], [0.8, 0.13 * k], [0.9, 0.05 * k], [1, 0]])}{by('top', [[-0.7, 1], [-0.6, 0.95], [-0.35, 0.65], [0, 0.03]])}
        {out('dark', '#000', [[held, 0.95 * d], [0.75, 0.8 * d], [0.85, 0.42 * d], [0.95, 0]])}{by('low', [[0, 0.05], [0.3, 0.85], [0.6, 1]])}
        {up('line', [[-1, '#fff', light ? 0.95 : 0.2], [0, '#fff', light ? 0.5 : 0.08], [0.5, '#fff', 0]])}{up('lip', [[-held, '#fff', light ? 1 : 0.3], [0, '#fff', light ? 0.4 : 0.08], [held, '#fff', 0]])}
      </defs>
      <circle r={r} fill={light ? '#a8a8a8' : '#17181a'} />
      <circle r={r} fill={fill('glow')} mask={fill('top')} /><circle r={r} fill={fill('dark')} mask={fill('low')} />
      {edge(1, 'line')}<circle r={r * held} fill={light ? '#cfcfcf' : '#333333'} />{edge(held, 'lip')}
    </>
  )
}

/** The shapes the shaded and the outline knobs share. */
function barShape(R, thick = 1) {
  const w = R * 0.08 * thick
  const near = R * 1.2
  return { half: R * 0.3, near, far: R * 1.5, groove: `M ${-w} ${-near} V ${-R * 0.84} A ${w} ${w} 0 0 0 ${w} ${-R * 0.84} V ${-near} Z` }
}
function headPaths(R, thick = 1) {
  const at = (x, y) => `${(x * R).toFixed(2)} ${(y * R).toFixed(2)}`
  const body = `M ${at(-0.066, -1.42)} L ${at(-0.03, -1.43)} L ${at(-0.034, -1.375)} L ${at(0.034, -1.375)} L ${at(0.03, -1.43)} L ${at(0.066, -1.42)} L ${at(0.118, -1)} L ${at(0.135, -0.57)} L ${at(0.22, 0.46)} Q ${at(0.25, 0.68)} ${at(0.375, 0.93)} L ${at(0.465, 1.38)} A ${R * 1.457} ${R * 1.457} 0 0 1 ${at(-0.465, 1.38)} L ${at(-0.375, 0.93)} Q ${at(-0.25, 0.68)} ${at(-0.22, 0.46)} L ${at(-0.135, -0.57)} L ${at(-0.118, -1)} Z`
  const top = `M ${at(-0.12, -0.57)} L ${at(0.12, -0.57)} L ${at(0.21, 0.46)} L ${at(0.285, 0.96)} A ${R} ${R} 0 0 1 ${at(-0.285, 0.96)} L ${at(-0.21, 0.46)} Z`
  const [wide, slim] = [0.055 * thick, 0.034 * thick]
  const groove = `M ${at(-wide, -0.5)} A ${R * wide} ${R * wide} 0 0 0 ${at(wide, -0.5)} L ${at(slim, -1.375)} L ${at(-slim, -1.375)} Z`
  return { body, top, groove }
}
function gripPaths(r, turn) {
  const at = (a, far) => polar(a + turn, r * far).map((n) => n.toFixed(2)).join(' ')
  const arc = (size, sweep, to) => `A ${r * size} ${r * size} 0 0 ${sweep} ${to}`
  const bites = Array.from({ length: 8 }, (_, i) => 22.5 + i * 45)
  const half = 17
  const grip = `M ${at(bites[0] - half, 0.86)} ${bites.map((a) => `${arc(0.34, 0, at(a + half, 0.86))} ${arc(0.86, 1, at(a + 45 - half, 0.86))}`).join(' ')} Z`
  return { at, arc, bites, half, grip }
}

/** The same knobs as lines, in the color of the text around them. */
export function KnobOutline({ variant, size, pointer = 'line', turn }) {
  const id = useId()
  const r = KNOB_PX[size] / 2
  const held = HELD_PX[size] / KNOB_PX[size]
  const R = r
  const w = 0.5
  const edge = r - w / 2
  const bold = Math.max(2, r * 0.15)
  const line = (from, to) => <line y1={-r * from} y2={-r * to} strokeWidth={bold} />
  const dot = (at, size = 0.08) => <circle cy={-r * at} r={Math.max(1, r * size)} fill="currentColor" stroke="none" />
  const turned = (children) => <g transform={`rotate(${turn})`}>{children}</g>
  const all = (children) => <g fill="none" stroke="currentColor" strokeWidth={w} strokeLinejoin="round">{children}</g>
  const wedge = (from) => { const at = (a, far) => polar(a, r * far).join(' '); const a = 22.5 - 17; return `M ${at(-a, from)} L ${at(-a, 1)} A ${r} ${r} 0 0 1 ${at(a, 1)} L ${at(a, from)} A ${r * from} ${r * from} 0 0 0 ${at(-a, from)} Z` }
  const under = (shape, inner) => <><mask id={id} maskUnits="userSpaceOnUse" x={-r * 2} y={-r * 2} width={r * 4} height={r * 4}><rect x={-r * 2} y={-r * 2} width={r * 4} height={r * 4} fill="#fff" />{turned(shape)}</mask><g mask={`url(#${id})`}><circle r={R} /><circle r={R * inner} /></g></>
  if (variant === 'bar') {
    const { half, near, far, groove } = barShape(R)
    const box = { x: -half, y: -near, width: half * 2, height: near + far }
    return all(<>{under(<rect {...box} fill="#000" stroke="none" />, 0.6)}{turned(<><rect {...box} /><path d={groove} fill="currentColor" stroke="none" /></>)}</>)
  }
  if (variant === 'chickenhead') {
    const at = (x, y) => `${(x * R).toFixed(2)} ${(y * R).toFixed(2)}`
    const head = `M ${at(-0.066, -1.42)} L ${at(0.066, -1.42)} L ${at(0.118, -1)} L ${at(0.135, -0.57)} L ${at(0.22, 0.46)} Q ${at(0.25, 0.68)} ${at(0.375, 0.93)} L ${at(0.465, 1.38)} A ${R * 1.457} ${R * 1.457} 0 0 1 ${at(-0.465, 1.38)} L ${at(-0.375, 0.93)} Q ${at(-0.25, 0.68)} ${at(-0.22, 0.46)} L ${at(-0.135, -0.57)} L ${at(-0.118, -1)} Z`
    const white = `M ${at(-0.055, -0.5)} A ${R * 0.055} ${R * 0.055} 0 0 0 ${at(0.055, -0.5)} L ${at(0.034, -1.42)} L ${at(-0.034, -1.42)} Z`
    return all(<>{under(<path d={head} fill="#000" stroke="none" />, 0.56)}{turned(<><path d={head} /><path d={`M ${at(0.285, 0.96)} A ${R} ${R} 0 0 1 ${at(-0.285, 0.96)}`} /><path d={white} fill="currentColor" stroke="none" /></>)}</>)
  }
  if (variant === 'cap') return all(<><circle r={edge} /><circle r={r * held} /><circle r={r * held * 0.8} />{turned(<><line y1={-r * 0.93} y2={-r * (held + 0.06)} strokeWidth={Math.max(1.25, r * 0.06)} strokeLinecap="round" />{dot(0.33, 0.06)}</>)}</>)
  if (variant === 'scalloped') return all(<><circle r={edge} /><path d={gripPaths(r, turn).grip} /><circle r={r * 0.5} />{turned(<path d={wedge(0.5)} fill="currentColor" stroke="none" />)}</>)
  return all(<><circle r={edge} /><circle r={r * held} />{turned(pointer === 'dot' ? dot(held - 0.17, 0.09) : line(1, 0.12))}</>)
}

/** The base under the bar and the chicken head: two soft rings with a thin lit edge, and a flat middle. `shape` is the outline of what stands on it. */
function KnobBase({ R, turn, light, shape }) {
  const id = useId()
  const fill = (name) => `url(#${id}${name})`
  const hair = Math.max(0.35, R * 0.018)
  const tone = light ? { base: ['#8e8e8e', '#6e6e6e'], dish: '#bcbcbc', line: 0.9, glow: 0.5 } : { base: ['#141414', '#0f0f0f'], dish: '#0e0e0e', line: 0.24, glow: 0.22 }
  return (
    <>
      <defs>
        <linearGradient id={`${id}base`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={-R} y2={R}><stop stopColor={tone.base[0]} /><stop offset="1" stopColor={tone.base[1]} /></linearGradient>
        <linearGradient id={`${id}still`} gradientUnits="userSpaceOnUse" x1={-R * 0.4} x2={R * 0.3} y1={-R} y2={R * 0.8}><stop stopColor="#fff" stopOpacity={tone.line} /><stop offset="1" stopColor="#fff" stopOpacity={tone.line * 0.15} /></linearGradient>
        <radialGradient id={`${id}glow`}>{[[0.55, 1], [0.61, 0.85], [0.67, 0.4], [0.73, 0.12], [0.8, 0.5], [0.85, 0.3], [0.91, 0], [1, 0.3]].map(([o, v]) => <stop key={o} offset={o} stopColor="#fff" stopOpacity={v * tone.glow} />)}</radialGradient>
        <linearGradient id={`${id}from`} x1="0.1" y1="0.15" x2="0.9" y2="0.85"><stop stopColor="#fff" /><stop offset="0.5" stopColor="#555" /><stop offset="0.62" stopColor="#1c1c1c" /><stop offset="1" stopColor="#666" /></linearGradient>
        <mask id={`${id}lit`}><circle r={R} fill={fill('from')} /></mask>
        <clipPath id={`${id}disc`}><circle r={R} /></clipPath>
        <filter id={`${id}soft`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={R * 0.07} /></filter>
        <filter id={`${id}blur`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={R * 0.1} /></filter>
      </defs>
      <g transform={`translate(0 ${R * 0.18})`} filter={fill('blur')} fillOpacity="0.3"><circle r={R} /><path d={shape} transform={`rotate(${turn})`} /></g>
      <circle r={R} fill={fill('base')} /><circle r={R} fill={fill('glow')} mask={fill('lit')} /><circle r={R - hair / 2} fill="none" stroke={fill('still')} strokeWidth={hair} />
      <g clipPath={fill('disc')}><path d={shape} transform={`rotate(${turn})`} filter={fill('soft')} stroke="#000" strokeWidth={R * 0.08} fillOpacity={light ? 0.35 : 0.9} strokeOpacity={light ? 0.2 : 0.5} /></g>
      <circle r={R * 0.56} fill={tone.dish} stroke={fill('still')} strokeWidth={hair} />
    </>
  )
}

/** How much the left and the right long side face the light, which comes from the upper left. */
const litSides = (turn) => {
  const lean = 0.7 * (Math.cos((turn * Math.PI) / 180) + Math.sin((turn * Math.PI) / 180))
  return [[-1, Math.max(0, lean)], [1, Math.max(0, -lean)]]
}

/** The border of a light head, the same on the bar and the chicken head: a faint dark hairline, and a soft light one on the side that faces the light. */
const HEAD_EDGE = { dark: 0.28, light: (lit) => 0.06 + 0.3 * lit }

/** A flat bar across the round base. */
function KnobBar({ r: R, turn, light, mark, glow }) {
  const hair = Math.max(0.35, R * 0.018)
  const { half, near, far, groove } = barShape(R, light ? DARK_MARK : 1)
  return (
    <>
      <KnobBase R={R} turn={turn} light={light} shape={`M ${-half} ${-near} H ${half} V ${far} H ${-half} Z`} />
      <g transform={`rotate(${turn})`}>
        {light && <rect x={-half} y={-near} width={half * 2} height={near + far} fill="none" stroke="#000" strokeOpacity={HEAD_EDGE.dark} strokeWidth={hair} />}
        <rect x={-half} y={-near} width={half * 2} height={near + far} fill={light ? '#cccccc' : '#0e0e0e'} />
        {litSides(turn).map(([side, lit]) => <line key={side} x1={side * (half - hair / 2)} x2={side * (half - hair / 2)} y1={-near} y2={far} stroke="#fff" strokeOpacity={light ? HEAD_EDGE.light(lit) : 0.06 + 0.24 * lit} strokeWidth={hair} />)}
        {[-near + hair / 2, far - hair / 2].map((y) => <line key={y} x1={-half} x2={half} y1={y} y2={y} stroke="#fff" strokeOpacity={light ? HEAD_EDGE.light(0.5) : 0.2} strokeWidth={hair} />)}
        {glow && <MarkGlow r={R} from={1.14} to={0.84} width={0.16} color={mark} />}<path d={groove} fill={mark} />{glow && <MarkGlow r={R} from={1.14} to={0.84} width={0.16} color={mark} hot />}
      </g>
    </>
  )
}

/** A pointer grip on a round base: a narrow nose that widens into a fan at the back. */
function KnobChickenHead({ r, turn, light, mark, glow }) {
  const id = useId()
  const fill = (name) => `url(#${id}${name})`
  const R = r
  const hair = Math.max(0.35, R * 0.018)
  const at = (x, y) => `${(x * R).toFixed(2)} ${(y * R).toFixed(2)}`
  const { body, top, groove } = headPaths(R, light ? DARK_MARK : 1)
  const walls = litSides(turn)
  const [neck, waist] = light ? [0.135, 0.22] : [0.12, 0.21]
  const tone = light
    ? { body: ['#cccccc', '#949494'], top: '#cccccc', edge: HEAD_EDGE.dark, glow: 0.6 }
    : { body: ['#1a1a1a', '#0e0e0e'], top: '#0e0e0e', edge: 0, glow: 0.22 }
  const down = (name, [from, to], far, turned) => <linearGradient id={id + name} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={-R * far} y2={R * far} gradientTransform={turned ? `rotate(${-turn})` : undefined}><stop stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient>
  return (
    <>
      <defs>
        {down('body', tone.body, 1.4, true)}
        <linearGradient id={`${id}across`} gradientUnits="userSpaceOnUse" x1={-R * 0.05} x2={R * 0.05} y1="0" y2="0"><stop stopColor="#000" stopOpacity={!light && walls[0][1] ? 0.45 : 0} /><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity={!light && walls[1][1] ? 0.45 : 0} /></linearGradient>
        <linearGradient id={`${id}mark`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={-R * 0.8} y2={-R * 1.42}><stop stopColor={mark} /><stop offset="1" stopColor={mark} stopOpacity="0.6" /></linearGradient>
        <linearGradient id={`${id}fan`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={R * 0.96} y2={R * 1.45}>{[[0, 0.6], [0.2, 0.5], [0.42, 0], [0.7, 0.1], [1, 0.25]].map(([o, v]) => <stop key={o} offset={o} stopColor="#fff" stopOpacity={v * tone.glow} />)}</linearGradient>
        <clipPath id={`${id}cut`}><path d={body} /></clipPath>
      </defs>
      <KnobBase R={R} turn={turn} light={light} shape={body} />
      <g transform={`rotate(${turn})`}>
        <path d={`M ${at(0.1, -1.14)} Q ${at(0.122, -0.97)} ${at(0.27, -0.955)} L ${at(-0.27, -0.955)} Q ${at(-0.122, -0.97)} ${at(-0.1, -1.14)} Z`} fill={light ? fill('body') : '#141414'} />
        <path d={body} fill={fill('body')} stroke="#000" strokeOpacity={tone.edge} strokeWidth={hair} strokeLinejoin="round" />
        <rect x={-R * 0.5} y={R * 0.96} width={R} height={R * 0.5} fill={fill('fan')} clipPath={`url(#${id}cut)`} />
        {walls.map(([side, lit]) => <path key={side} d={`M ${at(side * 0.21, 0.46)} Q ${at(side * 0.25, 0.68)} ${at(side * 0.375, 0.93)} L ${at(side * 0.465, 1.38)} L ${at(side * 0.285, 0.96)} Z`} fill={light ? '#000' : '#fff'} fillOpacity={light ? 0.2 * (1 - lit) : 0.03 + 0.1 * lit} />)}
        <path d={`M ${at(0.22, 0.46)} Q ${at(0.25, 0.68)} ${at(0.375, 0.93)} L ${at(0.465, 1.38)} A ${R * 1.457} ${R * 1.457} 0 0 1 ${at(-0.465, 1.38)} L ${at(-0.375, 0.93)} Q ${at(-0.25, 0.68)} ${at(-0.22, 0.46)}`} fill="none" stroke="#fff" strokeOpacity={light ? HEAD_EDGE.light(0.5) : 0.1} strokeWidth={hair} strokeLinejoin="round" />
        <path d={light ? `M ${at(-neck, -0.57)} L ${at(neck, -0.57)} L ${at(waist, 0.46)} L ${at(0.285, 0.96)} A ${R} ${R} 0 0 1 ${at(-0.285, 0.96)} L ${at(-waist, 0.46)} Z` : top} fill={tone.top} />
        <path d={`M ${at(0.285, 0.96)} A ${R} ${R} 0 0 1 ${at(-0.285, 0.96)}`} fill="none" stroke="#fff" strokeOpacity={light ? 0.75 : 0.28} strokeWidth={hair} />
        {walls.map(([side, lit]) => <path key={side} d={`M ${at(side * neck, -0.57)} L ${at(side * waist, 0.46)} L ${at(side * 0.285, 0.96)}`} fill="none" stroke="#fff" strokeOpacity={light ? HEAD_EDGE.light(lit) : 0.04 + 0.26 * lit} strokeWidth={hair} strokeLinejoin="round" />)}
        {walls.map(([side, lit]) => <g key={side}>
          <path d={`M ${at(side * 0.066, -1.42)} L ${at(side * 0.118, -1)} L ${at(side * 0.135, -0.57)} L ${at(side * 0.055, -0.57)} L ${at(side * 0.034, -1.375)} L ${at(side * 0.03, -1.43)} Z`} fill={light ? '#000' : '#fff'} fillOpacity={light ? 0.15 * (1 - lit) : 0.05 + 0.07 * lit} />
          <path d={`M ${at(side * 0.03, -1.43)} L ${at(side * 0.066, -1.42)} L ${at(side * 0.1, -1.14)} Q ${at(side * 0.122, -0.97)} ${at(side * 0.27, -0.955)}`} fill="none" stroke="#fff" strokeOpacity={light ? 0.15 + 0.5 * lit : 0.1 + 0.14 * lit} strokeWidth={hair} strokeLinejoin="round" />
        </g>)}
        {glow && <MarkGlow r={R} from={1.36} to={0.64} width={0.07} color={mark} />}<path d={groove} fill={fill('mark')} /><path d={groove} fill={fill('across')} />{glow && <MarkGlow r={R} from={1.36} to={0.64} width={0.07} color={mark} hot />}
      </g>
    </>
  )
}

/** A round grip with eight bites cut out of its edge, on a wider base. */
function KnobGrip({ r, turn, light, mark, glow }) {
  const id = useId()
  const fill = (name) => `url(#${id}${name})`
  const hair = Math.max(0.4, r * 0.02)
  const { at, arc, bites, half, grip } = gripPaths(r, turn)
  const [inner, outer] = [Math.max(0.6, r * 0.035), Math.max(1, r * 0.06)].map((w) => w * (light ? DARK_MARK : 1))
  const tone = light
    ? { base: ['#8c8c8c', '#5e5e5e'], grip: ['#a8a8a8', '#868686'], top: ['#acacac', '#8c8c8c'], groove: '#505050', bite: 0.4, shine: 1 }
    : { base: ['#2b2d2f', '#0a0a0a'], grip: ['#2a2c2e', '#151516'], top: ['#313335', '#1b1b1c'], groove: '#050505', bite: 0.6, shine: 0.5 }
  const down = (name, [from, to], far) => <linearGradient id={id + name} gradientUnits="userSpaceOnUse" x1={r * far * 0.35} x2={-r * far * 0.35} y1={-r * far} y2={r * far}><stop stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient>
  return (
    <>
      <defs>
        {down('base', tone.base, 1)}{down('grip', tone.grip, 0.86)}{down('top', tone.top, 0.5)}
        <linearGradient id={`${id}shine`} gradientUnits="userSpaceOnUse" x1={r * 0.6} x2={-r * 0.25} y1={-r * 0.7} y2={r * 0.45}><stop stopColor="#fff" stopOpacity={tone.shine} /><stop offset="0.55" stopColor="#fff" stopOpacity={tone.shine * 0.3} /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <radialGradient id={`${id}shadow`}><stop offset="0.75" stopColor="#000" stopOpacity="0.5" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cy={r * 0.1} r={r * 1.13} fill={fill('shadow')} />
      <circle r={r} fill={light ? '#4c4c4c' : '#060606'} /><circle r={r - hair * 1.5} fill={fill('base')} />
      <path d={bites.map((a) => `M ${at(a - half, 0.86)} ${arc(0.34, 0, at(a + half, 0.86))} ${arc(0.5, 0, at(a - half, 0.86))} Z`).join(' ')} fill="#000" fillOpacity={tone.bite} />
      <path d={grip} fill={fill('grip')} stroke={fill('shine')} strokeWidth={hair} strokeLinejoin="round" />
      <circle r={r * 0.6} fill={tone.groove} /><circle r={r * 0.565} fill="none" stroke={fill('shine')} strokeWidth={hair} />
      <circle r={r * 0.5} fill={fill('top')} stroke={fill('shine')} strokeWidth={hair} />
      <g transform={`rotate(${turn})`}>{glow && <MarkGlow r={r} from={0.92} to={0.6} width={0.1} color={mark} />}<path d={`M ${-inner} ${-r * 0.56} L ${-outer} ${-r * 0.95} H ${outer} L ${inner} ${-r * 0.56} Z`} fill={mark} stroke={mark} strokeWidth={hair} strokeLinejoin="round" />{glow && <MarkGlow r={r} from={0.92} to={0.6} width={0.1} color={mark} hot />}</g>
    </>
  )
}
