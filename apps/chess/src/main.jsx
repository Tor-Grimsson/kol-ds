import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ModalProvider } from '@kolkrabbi/kol-component'
import { installPointerFocus } from '@kolkrabbi/kol-framework'
import './index.css'
import Frame from './screens/Frame.jsx'
import Home from './screens/Home.jsx'
import Games from './screens/Games.jsx'
import Analysis from './screens/Analysis.jsx'
import Play from './screens/Play.jsx'
import DatabaseHome from './database/DatabaseHome.jsx'
import Stats from './screens/Stats.jsx'
import Insights from './screens/Insights.jsx'
import Bot from './screens/Bot.jsx'
import Shell from './b/Shell.jsx'
import BoardPage from './b/App.jsx'
import LandingPage from './b/LandingPage.jsx'
import DatabasePage from './b/DatabasePage.jsx'
import StatsPage from './b/StatsPage.jsx'
import PlayPage from './b/PlayPage.jsx'
import BotPage from './b/BotPage.jsx'
import InsightsPage from './b/InsightsPage.jsx'
import SettingsPage from './b/SettingsPage.jsx'

const screens = (database) => (
  <>
    <Route index element={<Home />} />
    <Route path="analysis" element={<Analysis />} />
    <Route path="games" element={<Games />} />
    <Route path="database" element={database} />
    <Route path="stats" element={<Stats />} />
    <Route path="play" element={<Play />} />
    <Route path="bot" element={<Bot />} />
    <Route path="insights" element={<Insights />} />
    <Route path="settings" element={<Home />} />
  </>
)

installPointerFocus()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ModalProvider>
        <Routes>
          <Route index element={<Navigate to="/a" replace />} />
          <Route path="a" element={<Frame base="/a" homes={['', 'games', 'database']} />}>{screens(<DatabaseHome />)}</Route>
          <Route path="b" element={<Shell />}>
            <Route index element={<LandingPage />} />
            <Route path="analysis" element={<BoardPage />} />
            <Route path="games" element={<Navigate to="/b/database" replace />} />
            <Route path="database" element={<DatabasePage />} />
            <Route path="stats" element={<StatsPage />} />
            <Route path="play" element={<PlayPage />} />
            <Route path="bot" element={<BotPage />} />
            <Route path="insights" element={<InsightsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </ModalProvider>
    </BrowserRouter>
  </StrictMode>,
)
