import { Divider } from '@kolkrabbi/kol-component'
import Toggle from '../switches/Toggle.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleKnob, ModuleFader } from './ModuleGeneratorsParts.jsx'

/* THE CONSOLE MODULE'S FACE, from kol-fxr's `src/monitor/modules/display/ConsoleModule.jsx` (`ConsolePanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame`, mixes, and draws the
 * screen through `canvasRef`. */

const CHS = ['a', 'b', 'c', 'd']

/**
 * ModuleConsole — The body of the Console module. Four channel strips (input, two sends, the level fader, on), the two
 * send and return pairs, the master strip, and the screen with its background, trails, pen and output.
 *
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id      the module's id, the jacks' `moduleId`
 * @param {object}   canvasRef   the screen; the consumer draws it
 * @param {number}   lvlA … lvlD, s1A … s1D, s2A … s2D, rtn1, rtn2, bg, trails, masterLvl, mstS1, mstS2   with `setLvlA` and so on
 * @param {boolean}  muteA … muteD, send1On, send2On, masterOn   with their setters
 * @param {Object<string, boolean>} chConns   the channel inputs patched, by `a` to `d`
 * @param {{current: Object<string, *>}} chRefs   the channel inputs' signals, by `a` to `d`
 * @param {boolean}  rtn1Conn, rtn2Conn, penConn, bgConn, mstBgConn   which other inputs are patched
 * @param {{current:*}} rtn1InRef, rtn2InRef, penRef, bgInRef, mstBgRef, send1Ref, send2Ref, masterOutRef   their signals
 */
export default function ModuleConsole({ jack, id, canvasRef, lvlA, lvlB, lvlC, lvlD, s1A, s1B, s1C, s1D, s2A, s2B, s2C, s2D, rtn1, rtn2, muteA, muteB, muteC, muteD, send1On, send2On, bg, trails, masterLvl, mstS1, mstS2, masterOn, setLvlA, setLvlB, setLvlC, setLvlD, setS1A, setS1B, setS1C, setS1D, setS2A, setS2B, setS2C, setS2D, setRtn1, setRtn2, setMuteA, setMuteB, setMuteC, setMuteD, setSend1On, setSend2On, setBg, setTrails, setMasterLvl, setMstS1, setMstS2, setMasterOn, chConns, chRefs, rtn1Conn, rtn1InRef, rtn2Conn, rtn2InRef, penConn, penRef, bgConn, bgInRef, mstBgConn, mstBgRef, send1Ref, send2Ref, masterOutRef }) {
  const lvls = [lvlA, lvlB, lvlC, lvlD]
  const setLvls = [setLvlA, setLvlB, setLvlC, setLvlD]
  const s1s = [s1A, s1B, s1C, s1D]
  const setS1s = [setS1A, setS1B, setS1C, setS1D]
  const s2s = [s2A, s2B, s2C, s2D]
  const setS2s = [setS2A, setS2B, setS2C, setS2D]
  const mutes = [muteA, muteB, muteC, muteD]
  const setMutes = [setMuteA, setMuteB, setMuteC, setMuteD]

  const ch = { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', gap: 3 }

  return (
    <div style={{ display: 'flex', height: '100%', gap: 12, padding: '4px 2px 4px 12px' }}>

      {/* 4 Channel strips with dividers */}
      {CHS.map((ci, i) => (
        <div key={ci} style={{ display: 'contents' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', gap: 3 }}>
            <LabeledJack jackComponent={jack} type="in" port={ci} moduleId={id} active={chConns[ci]} signalRef={{ get current() { return chRefs.current[ci] } }} label={ci} />
            <ModuleKnob value={s1s[i]} onChange={setS1s[i]} label="s1" />
            <ModuleKnob value={s2s[i]} onChange={setS2s[i]} label="s2" />
            <div style={{ flex: 1, display: 'flex', alignItems: 'stretch', padding: '16px 0' }}>
              <ModuleFader value={lvls[i]} onChange={setLvls[i]} direction="vertical" height="100%" />
            </div>
            <Toggle value={!mutes[i]} onChange={() => setMutes[i](!mutes[i])} label="on" size="sm" />
          </div>
          {i < 3 && <Divider variant="vertical" height="fill" />}
        </div>
      ))}

      <Divider variant="vertical" height="fill" />

      {/* Send/Return section */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', height: '100%', gap: 4 }}>
        <div style={{ ...ch, flex: 1 }}>
          <Toggle value={send1On} onChange={setSend1On} label="R1" size="sm" />
          <LabeledJack jackComponent={jack} type="out" port="snd1" moduleId={id} signalRef={send1Ref} label="snd" />
          <LabeledJack jackComponent={jack} type="in" port="rtn1" moduleId={id} active={rtn1Conn} signalRef={rtn1InRef} label="rtn" />
          <ModuleKnob value={rtn1} onChange={setRtn1} label="rtn" />
        </div>
        <Divider className="py-4" />
        <div style={{ ...ch, flex: 1 }}>
          <Toggle value={send2On} onChange={setSend2On} label="R2" size="sm" />
          <LabeledJack jackComponent={jack} type="out" port="snd2" moduleId={id} signalRef={send2Ref} label="snd" />
          <LabeledJack jackComponent={jack} type="in" port="rtn2" moduleId={id} active={rtn2Conn} signalRef={rtn2InRef} label="rtn" />
          <ModuleKnob value={rtn2} onChange={setRtn2} label="rtn" />
        </div>
      </div>

      <Divider variant="vertical" height="fill" />

      {/* Master strip */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', gap: 3 }}>
        <LabeledJack jackComponent={jack} type="in" port="mstBg" moduleId={id} active={mstBgConn} signalRef={mstBgRef} label="bg" />
        <ModuleKnob value={mstS1} onChange={setMstS1} label="s1" />
        <ModuleKnob value={mstS2} onChange={setMstS2} label="s2" />
        <div style={{ flex: 1, display: 'flex', alignItems: 'stretch', padding: '16px 0' }}>
          <ModuleFader value={masterLvl} onChange={setMasterLvl} direction="vertical" height="100%" />
        </div>
        <Toggle value={masterOn} onChange={setMasterOn} label="on" size="sm" />
      </div>

      {/* Canvas + controls */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, flex: 1, minHeight: 0 }}>
        <canvas
          ref={canvasRef}
          width={200}
          height={120}
          style={{ flex: 1, minHeight: 0, width: '100%', borderRadius: 2, border: 'var(--kol-hw-line) solid var(--kol-fg-08)' }}
        />
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <LabeledJack jackComponent={jack} type="in" port="bgCV" moduleId={id} active={bgConn} signalRef={bgInRef} label="cv" />
          <ModuleKnob value={bg} onChange={setBg} label="bg" />
          <ModuleKnob value={trails} onChange={setTrails} label="trails" />
          <LabeledJack jackComponent={jack} type="in" port="pen" moduleId={id} active={penConn} signalRef={penRef} label="pen" />
          <LabeledJack jackComponent={jack} type="out" port="out" moduleId={id} signalRef={masterOutRef} label="out" />
        </div>
      </div>
    </div>
  )
}
