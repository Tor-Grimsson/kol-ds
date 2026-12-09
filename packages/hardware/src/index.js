// @kolkrabbi/kol-hardware — hardware panel controls for instruments: everything drawn as hardware
// (mixers, synths, racks, decks). Renamed from kol-controls 2026-09-27 (user ruling: "hardware"
// says what it is — `controls` also meant the app atoms). Five groups:
//
//   value        things you turn or slide — the touch ParamSheet (Knob · Fader are kol-component's
//                `Knob` / `Slider` at `variant="panel"`; the names here are aliases)
//   switches     hardware switches and buttons — Toggle · FlipToggle · RockerSwitch · IconButton
//   indicators   lights and patching — LED · JackSocket · LabeledJack
//   panel        panel furniture — PanelLabel · ModuleHeader
//   frames       the shells a module is built in — ModuleFrame · ChannelStrip · FlipCard — and the
//                rack they mount in: RackCase · RackRow · RackSlot
//
// App-scale inputs are kol-component's (Dropdown · Input · Stepper at size="xs"); the panel copies
// retired in kol-controls 0.3.0 (ControlsXsStep).

// value
export { default as Knob } from './value/Knob.jsx'
export { default as Fader } from './value/Fader.jsx'
/* any value control made patchable — an expression in its readout, a modulation source on right-click (2026-10-28) */
export { default as Modulatable } from './value/Modulatable.jsx'
export { default as useExpressionValue } from './value/useExpressionValue.js'
export { default as ParamSheet } from './value/ParamSheet.jsx'
export { default as KnobCv } from './value/KnobCv.jsx'
export { default as SliderCv } from './value/SliderCv.jsx'
/* moved to kol-component with the controls that arm it (2026-10-01); re-exported so imports hold */
export { armLongPress } from '@kolkrabbi/kol-component'
// switches
export { default as Toggle } from './switches/Toggle.jsx'
export { default as FlipToggle } from './switches/FlipToggle.jsx'
export { default as RockerSwitch } from './switches/RockerSwitch.jsx'
export { default as IconButton } from './switches/IconButton.jsx'
export { default as IconButtonSelect } from './switches/IconButtonSelect.jsx'
// indicators
export { default as LED } from './indicators/LED.jsx'
export { default as JackSocket } from './indicators/JackSocket.jsx'
export { default as LabeledJack } from './indicators/LabeledJack.jsx'
// panel
export { default as PanelLabel } from './panel/PanelLabel.jsx'
export { default as ModuleHeader } from './panel/ModuleHeader.jsx'
// frames
export { default as ModuleFrame } from './frames/ModuleFrame.jsx'
export { default as ChannelStrip } from './frames/ChannelStrip.jsx'
export { default as FlipCard } from './frames/FlipCard.jsx'
/* a panel dragged by its body and scaled from a corner grip — monitor's and mirror's hook, one copy (2026-10-28) */
export { useFloating, FLOATING_MIN_SCALE, FLOATING_MAX_SCALE } from './frames/useFloating.js'
/* the transport's face (2026-10-28): the timeline strip and the scrubber over a `createTransport()` clock, and its hooks */
export { default as TimeStrip, Scrubber } from './panel/TimeStrip.jsx'
export { useTransport, useTransportPlaying, useTransportNow } from './panel/useTransport.js'
/* the rack (2026-10-01, user ruling: it comes into the design system) — the case, its 1U/3U rows
 * and the HP slot, lifted from kol-monitor; what mounts where and routing stay in the consumer */
export { default as RackCase, RackRow, RackSlot } from './frames/Rack.jsx'
export { HP_PX, TOTAL_HP, MIN_HP, ROW_HEIGHT, RAIL_HEIGHT, hpToPx } from './frames/eurorack.js'
/* fxr's rack parts (plan-2026-12-09-fxr-forks-home 4.3): a slot's move keys, the body's layouts, the patch cables and
 * the three utility module bodies (Patch, Perf, Power), laid in a ModuleFrame by the consumer */
export { default as RackSlotArrows } from './frames/RackSlotArrows.jsx'
export { default as ModuleLayout, ModuleControls, ModuleRow, ModuleJacks } from './frames/ModuleLayout.jsx'
export { default as PatchCableOverlay } from './indicators/PatchCableOverlay.jsx'
export { default as ModulePatch } from './modules/ModulePatch.jsx'
export { default as ModulePerf } from './modules/ModulePerf.jsx'
export { default as ModulePower } from './modules/ModulePower.jsx'
/* the module faces, fxr's panels without the frame (plan-2026-12-09-fxr-forks-home 4.4) */
export { default as ModuleAttenuator } from './modules/ModuleAttenuator.jsx'
export { default as ModuleClock } from './modules/ModuleClock.jsx'
export { default as ModuleClockDivider } from './modules/ModuleClockDivider.jsx'
export { default as ModuleColorizer } from './modules/ModuleColorizer.jsx'
export { default as ModuleComparator } from './modules/ModuleComparator.jsx'
export { default as ModuleConsole } from './modules/ModuleConsole.jsx'
export { default as ModuleConstant } from './modules/ModuleConstant.jsx'
export { default as ModuleDelay } from './modules/ModuleDelay.jsx'
export { default as ModuleDither } from './modules/ModuleDither.jsx'
export { default as ModuleEnvelope } from './modules/ModuleEnvelope.jsx'
export { default as ModuleExpression } from './modules/ModuleExpression.jsx'
export { default as ModuleFilter } from './modules/ModuleFilter.jsx'
export { default as ModuleGenHifi } from './modules/ModuleGenHifi.jsx'
export { default as ModuleGenLofi } from './modules/ModuleGenLofi.jsx'
export { default as ModuleJoystick } from './modules/ModuleJoystick.jsx'
export { default as ModuleKaleidoscope } from './modules/ModuleKaleidoscope.jsx'
export { default as ModuleLFO } from './modules/ModuleLFO.jsx'
export { default as ModuleLife } from './modules/ModuleLife.jsx'
export { default as ModuleLineGen } from './modules/ModuleLineGen.jsx'
export { default as ModuleLogic } from './modules/ModuleLogic.jsx'
export { default as ModuleMagneto } from './modules/ModuleMagneto.jsx'
export { default as ModuleMaths } from './modules/ModuleMaths.jsx'
export { default as ModuleMixer } from './modules/ModuleMixer.jsx'
export { default as ModuleModulatorGen } from './modules/ModuleModulatorGen.jsx'
export { default as ModuleMonitor } from './modules/ModuleMonitor.jsx'
export { default as ModuleMult } from './modules/ModuleMult.jsx'
export { default as ModuleNoise } from './modules/ModuleNoise.jsx'
export { default as ModuleOscilloscope } from './modules/ModuleOscilloscope.jsx'
export { default as ModuleOutput } from './modules/ModuleOutput.jsx'
export { default as ModulePen } from './modules/ModulePen.jsx'
export { default as ModuleQuadVCA } from './modules/ModuleQuadVCA.jsx'
export { default as ModuleQuantizer } from './modules/ModuleQuantizer.jsx'
export { default as ModuleRGBOscillator } from './modules/ModuleRGBOscillator.jsx'
export { default as ModuleRadialGen } from './modules/ModuleRadialGen.jsx'
export { default as ModuleRamp } from './modules/ModuleRamp.jsx'
export { default as ModuleRaster } from './modules/ModuleRaster.jsx'
export { default as ModuleRecorder } from './modules/ModuleRecorder.jsx'
export { default as ModuleReverb } from './modules/ModuleReverb.jsx'
export { default as ModuleRingMod } from './modules/ModuleRingMod.jsx'
export { default as ModuleRuttEtra } from './modules/ModuleRuttEtra.jsx'
export { default as ModuleS2V } from './modules/ModuleS2V.jsx'
export { default as ModuleSMX3 } from './modules/ModuleSMX3.jsx'
export { default as ModuleSVG } from './modules/ModuleSVG.jsx'
export { default as ModuleSampleHold } from './modules/ModuleSampleHold.jsx'
export { default as ModuleScaleOffset } from './modules/ModuleScaleOffset.jsx'
export { default as ModuleScope } from './modules/ModuleScope.jsx'
export { default as ModuleSequencer } from './modules/ModuleSequencer.jsx'
export { default as ModuleSlitEcho } from './modules/ModuleSlitEcho.jsx'
export { default as ModuleSwitch } from './modules/ModuleSwitch.jsx'
export { default as ModuleTransform } from './modules/ModuleTransform.jsx'
export { default as ModuleV2S } from './modules/ModuleV2S.jsx'
export { default as ModuleVCA } from './modules/ModuleVCA.jsx'
export { default as ModuleWaveform } from './modules/ModuleWaveform.jsx'
export { default as ModuleWaveshaper } from './modules/ModuleWaveshaper.jsx'
export { default as ModuleWindow } from './modules/ModuleWindow.jsx'
export { default as ModuleWireframe } from './modules/ModuleWireframe.jsx'
// signal — the components over the signal engine (the engine itself, React-free, is `./signal`)
export { default as SignalScope } from './indicators/SignalScope.jsx'
export { default as SignalReference } from './panel/SignalReference.jsx'
export { default as EnvelopeGenerator, useEnvelopeGenerator, EnvelopeModeToggle, adsrCode } from './value/EnvelopeGenerator.jsx'
