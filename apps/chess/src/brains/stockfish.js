import { LIVE } from './mode.js'
import FixtureEngine from './stockfish.fixture.js'

const ENGINE_URL = '/chess/engine/stockfish-18-lite-single.js#/chess/engine/stockfish-18-lite-single.wasm'

export const spawnEngine = () => (LIVE ? new Worker(ENGINE_URL) : new FixtureEngine())
