import { useEffect, useState } from 'react'
import { SectionText, ContentText, CodeBlock, Badge, SpecList } from '@kolkrabbi/kol-component'

import encodingSrc from '../../train/encoding.py?raw'
import prepareSrc from '../../train/prepare.py?raw'
import modelSrc from '../../train/model.py?raw'
import finetuneSrc from '../../train/finetune.py?raw'

const BASE = import.meta.env.BASE_URL
const getJson = (path) =>
  fetch(`${BASE}${path}`).then((r) => {
    if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`)
    return r.json()
  })

const excerpt = (src, name) => {
  const start = src.search(new RegExp(`^(def|class) ${name}\\b`, 'm'))
  if (start < 0) return `# ${name} not found`
  const rest = src.slice(start)
  const end = rest.search(/\n(?=(def|class) |\w)/)
  return (end < 0 ? rest : rest.slice(0, end)).trimEnd()
}

export const blockId = (label) => `bot-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

const Block = ({ label, headline, children }) => (
  <section id={blockId(label)} className="flex flex-col gap-3">
    <SectionText label={label} headline={headline} headlineAs="h2" headlineSize="heading-04" gap="gap-2" />
    {children}
  </section>
)

const P = ({ children }) => (
  <p className="kol-mono-12 text-fg-64 max-w-[var(--kol-content-measure)]">{children}</p>
)

const pct = (v) => (typeof v === 'number' ? `${(v * 100).toFixed(2)}%` : '—')

const repertoireLine = (moves) =>
  moves
    .filter((m) => m.p >= 0.01)
    .map((m) => `${m.san} ${(m.p * 100).toFixed(0)}%`)
    .join(', ')

export const BOT_BLOCKS = ["THE SHORT VERSION", "1 · THE DATA", "2 · THE NETWORK", "3 · THE TRAINING", "4 · DOES IT WORK", "THE EVIDENCE", "5 · IN THE BROWSER", "6 · WHAT IT STILL CANNOT DO", "STATUS"]

const BotPage = () => {
  const [book, setBook] = useState(null)
  const [model, setModel] = useState(null)
  const [modelMissing, setModelMissing] = useState(false)

  useEffect(() => {
    let alive = true
    getJson('chess/books/style-book.json')
      .then((b) => alive && setBook(b.meta))
      .catch(() => {})
    getJson('chess/models/personality.json')
      .then((m) => alive && setModel(m))
      .catch(() => alive && setModelMissing(true))
    return () => {
      alive = false
    }
  }, [])

  const lift =
    model?.move_match && model?.baseline ? (model.move_match / model.baseline).toFixed(1) : null

  return (
    <div className="flex max-w-[var(--kol-content-canvas)] flex-col gap-14">
      <Block label="THE SHORT VERSION" headline="It predicts the move I would play">
        <P>
          A neural network is shown a position and asked which move I play here — not which move
          is best. It was trained on every move I made in 27,200 chess.com games, and it is told
          my rating at the time, so the same network answers differently at 1200 and at
          1900.
        </P>
        <P>
          An opening book still handles the first few moves, because exact memorised lines beat a
          network in positions I have literally been in hundreds of times. Everything after that —
          which used to be a generic engine at a fixed strength, and was nobody — is the model.
        </P>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" size="sm">974,566 training positions</Badge>
          <Badge variant="secondary" size="sm">2.36M parameters</Badge>
          <Badge variant={model ? 'success' : 'outline'} size="sm">
            {model ? `${pct(model.move_match)} move match` : 'no model trained yet'}
          </Badge>
        </div>
      </Block>

      <Block label="1 · THE DATA" headline="Every move I ever made becomes one training example">
        <P>
          One sample per move <em>I</em> played: the position I faced, the move I chose, and my
          rating. Nothing consults an engine — the label is what I actually played, mistakes
          included, because the mistakes are the personality.
        </P>
        <P>
          The old opening book read only the first 30 plies and threw away any position it had not
          seen twice, which kept 5.9% of what it observed. None of that applies to a network: a
          position reached once still teaches something, and move 40 teaches as much as move 4.
        </P>
        <SpecList
          items={[
            { label: 'Source', value: "106 monthly PGN files from chess.com, cached locally" },
            { label: 'Samples', value: "974,566 — whole games, no ply cap, no minimum" },
            { label: 'By phase', value: "middlegame 424,581, opening 321,997, endgame 227,988" },
            { label: 'Rating span', value: "1100–1900, every band populated (median 1584)" },
            { label: 'Built by', value: "train/prepare.py, Python, ~140 lines" },
          ]}
        />
        <CodeBlock language="python" filename="train/encoding.py" size="sm"
          code={excerpt(encodingSrc, 'encode_board')} />
        <P>
          The board becomes 18 planes of 8×8 — one per piece type per colour, plus side to move,
          castling rights and en passant. It is written from the mover's point of view and mirrored
          when black moves, so the network only ever learns one perspective instead of two from
          half the data.
        </P>
        <CodeBlock language="python" filename="train/prepare.py" size="sm"
          code={excerpt(prepareSrc, 'samples_from')} />
      </Block>

      <Block label="2 · THE NETWORK" headline="A residual tower, and the rating as an input plane">
        <P>
          Chess is repetitive in space: a knight fork looks the same on b5 as on g5. A convolution
          learns that pattern once instead of sixty-four times, which is why this is a residual
          tower and not a stack of dense layers — the same shape Maia and Leela use.
        </P>
        <P>
          The one addition is the rating. It is broadcast to a full plane and fed in at the stem,
          so every layer sees it. That is what lets one model cover the whole range rather than
          training eight of them, and it is what the strength setting on the play page actually
          controls.
        </P>
        <CodeBlock language="python" filename="train/model.py" size="sm"
          code={excerpt(modelSrc, 'Personality')} />
        <SpecList
          items={[
            { label: 'Shape', value: "6 residual blocks × 64 filters — Maia's tower, unshrunk" },
            { label: 'Parameters', value: model ? `2,360,482 (${model.size_mb} MB as ONNX)` : '2,360,482' },
            { label: 'Output', value: "1858 moves — every queen ray, knight jump and underpromotion" },
            { label: 'Why so small', value: "it trains on a CPU here and downloads into a phone" },
          ]}
        />
      </Block>

      <Block label="3 · THE TRAINING" headline="Predict my move, and split so the score is honest">
        <P>
          Cross-entropy against the move I played. The part that takes discipline is not the loop
          but the split: dividing moves at random puts the same game's opening on both sides of the
          fence, and the model scores well by recognising positions it was trained on. Whole games
          are held out instead.
        </P>
        <CodeBlock language="python" filename="train/finetune.py" size="sm"
          code={excerpt(finetuneSrc, 'split_by_game')} />
        <P>
          The metric is move-match — of my held-out moves, how many does the model pick — because
          loss going down only proves the optimiser works. The number to beat is guessing my
          single most common move every time.
        </P>
        <CodeBlock language="python" filename="train/finetune.py" size="sm"
          code={excerpt(finetuneSrc, 'move_match')} />
      </Block>

      <Block label="4 · DOES IT WORK" headline="The scoreboard, from the last real run">
        {modelMissing && (
          <P>
            No model has been trained into <code>public/models/</code> yet, so there is nothing to
            report here. Run <code>train/finetune.py</code> then <code>train/export.py</code>.
          </P>
        )}
        {model && (
          <SpecList
            items={[
              { label: 'Move match', value: `${pct(model.move_match)} of my held-out moves picked exactly` },
              { label: 'Top-3', value: `${pct(model.top3)} — my move is in the model's top three` },
              { label: 'Baseline', value: `${pct(model.baseline)} — always guessing my most common move` },
              { label: 'Lift over baseline', value: lift ? `${lift}×` : '—' },
              { label: 'Held out', value: "whole games, never seen in training" },
              { label: 'Rating actually used', value: typeof model.conditioning_flip === 'number'
                  ? `asked at 1100 and at 1900, the top move differs on ${pct(model.conditioning_flip)} of positions`
                  : '—' },
              { label: 'Trained for', value: model.epoch ? `${model.epoch} epoch${model.epoch > 1 ? 's' : ''}` : '—' },
            ]}
          />
        )}
        <P>
          The rating row is there because nothing in the training forces the network to use that
          plane — it is free to ignore it and be one strength wearing eight labels. So it is
          measured on real positions rather than asserted, and the number ships whatever it says.
        </P>
        <P>
          Published Maia models reach roughly 50% move-match against a whole rating population.
          This one is aimed at a single player on a fraction of the data and trained on a CPU, so
          it is measured against the honest baseline above rather than against that headline.
        </P>
      </Block>

      <Block label="THE EVIDENCE" headline="It reproduces my repertoire, unprompted">
        <P>
          The strongest thing on this page, and the cheapest to check. The network was never shown
          the opening book — it only ever saw board planes and the move I played. If it
          independently arrives at my repertoire, it has learned <em>me</em> rather than learned
          chess.
        </P>
        {model?.repertoire ? (
          <SpecList
            items={[
              { label: 'First move', value: repertoireLine(model.repertoire.start) },
              { label: 'After 1.e4 e5', value: repertoireLine(model.repertoire.after_e4_e5) },
              { label: 'My book says', value: "e4 13,391× vs d4 99×, then f4 3,748×, the King's Gambit" },
            ]}
          />
        ) : (
          <P>No model trained yet.</P>
        )}
      </Block>

      <Block label="5 · IN THE BROWSER" headline="Exported to ONNX, and nothing leaves the machine">
        <P>
          The trained weights go out as ONNX and run through onnxruntime-web. No server, no API —
          the same property the rest of this app has. The model only downloads when a game actually
          needs a move out of book.
        </P>
        <SpecList
          items={[
            { label: 'Runtime', value: "onnxruntime-web, wasm backend" },
            { label: 'Model', value: model ? `public/models/personality.onnx, ${model.size_mb} MB` : 'not built' },
            { label: 'Legal moves', value: "masked before the softmax — a policy head does not know the rules" },
            { label: 'Export check', value: "train/export.py fails if ONNX and PyTorch disagree" },
          ]}
        />
        <P>
          The riskiest seam in the whole thing is that the board is encoded twice — by Python for
          training and by JavaScript at play time. A mismatch throws no error; the model simply
          receives a position from a world it never saw. So the move list is exported rather than
          re-derived, and a test checks the JavaScript encoder against planes generated by the
          Python one, plane by plane. It has already caught one: en passant, where the two chess
          libraries disagree on 8% of positions.
        </P>
      </Block>

      <Block label="6 · WHAT IT STILL CANNOT DO" headline="The honest limits">
        <P>
          <strong>The masters have no model.</strong> Fischer and the rest are still opening books
          and an engine — there is no archive of their moves at nine different ratings to train on,
          and 800 games is not 27,200.
        </P>
        <P>
          <strong>It has no idea whether it is winning.</strong> There is a policy head and no value
          head: it predicts the move I would play, not the move that wins. In a lost position it
          plays what I play in lost positions, which is the point, but it cannot tell you that.
        </P>
        <P>
          <strong>It was trained on a CPU.</strong> Six blocks of 64 filters on an Intel iMac with no
          usable GPU. A larger tower on real hardware would score better; this is what fits.
        </P>
        <P>
          <strong>The years are lopsided.</strong> 2017 contributes 8,984 games and 2022 contributes
          382, so it knows early me far better than recent me.
        </P>
      </Block>

      <Block label="STATUS" headline="Ongoing, and openly unfinished">
        <P>
          The book is still there for the opening and the think-time still comes from my real
          clocks. What changed is everything after move three, which used to be a stranger.
        </P>
        {book && (
          <SpecList
            items={[
              { label: 'Book', value: `${book.positions.toLocaleString()} positions, ${book.games.toLocaleString()} games` },
              { label: 'Model', value: model ? `trained, ${pct(model.move_match)} move match` : 'not trained' },
            ]}
          />
        )}
        <ContentText
          variant="default"
          title="Everything here is checkable"
          date="Four Python files in train/, one inference module in src/play/. The code on this page is imported from those files, not copied."
        />
      </Block>
    </div>
  )
}

export default BotPage
