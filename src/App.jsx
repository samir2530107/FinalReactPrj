import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import Home from './comp/Home.jsx'
import Profile from './comp/Profile.jsx'
import NotFound from './comp/NotFound.jsx'
import StudyPlanner from './projects/StudyPlanner.jsx'
import PlayersList from './projects/PlayersList.jsx'
import CampusMarket from './projects/CampusMarket.jsx'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header className="site-header">
          <NavLink to="/" className="brand-lockup">
  <span className="brand-symbol">RP</span>
  <span>
    REACT PROJECT
    <small>BUILD · LEARN · CREATE</small>
  </span>
</NavLink>
          <div className="header-note">NEPAL🏡 ↗ SOUTH KOREA✈️ <span>✳</span> 2026</div>
        </header>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink end to="/">Home</NavLink>
          <NavLink to="/profile">Our Team</NavLink>
          <NavLink to="/projects/studyPlanner">Study Planner📖</NavLink>
          <NavLink to="/projects/playersList">Player Profiles⚽</NavLink>
          <NavLink to="/projects/campusMarket">Campus Market🛒</NavLink>
        </nav>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/projects/studyPlanner" element={<StudyPlanner />} />
            <Route path="/projects/playersList" element={<PlayersList />} />
            <Route path="/projects/campusMarket" element={<CampusMarket />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <footer className="site-footer"><span>NS10 · REACT FINAL PROJECT</span><NavLink to="/">Return to the beginning ↑</NavLink></footer>
      </div>
    </BrowserRouter>
  )
}

export default App
