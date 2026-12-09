import { useState } from 'react'
import { Link } from 'react-router-dom'
import PlayersCard from './PlayersCard.jsx'
import './PlayerList.css'

const players = [
  { id: 1, name: 'Lionel Messi', country: 'Argentina', age: 39, imageUrl: '/playersimg/messi.png', intro: 'An Argentine forward admired for his close control, creative passing, and precise finishing.' },
  { id: 2, name: 'Neymar Jr.', country: 'Brazil', age: 34, imageUrl: '/playersimg/neymar.png', intro: 'A Brazilian attacker known for his quick footwork, flair, and imaginative play.' },
  { id: 3, name: 'Luis Suárez', country: 'Uruguay', age: 39, imageUrl: '/playersimg/suarez.png', intro: 'A Uruguayan striker recognized for sharp movement, determination, and goal scoring.' },
  { id: 4, name: 'Cristiano Ronaldo', country: 'Portugal', age: 41, imageUrl: '/playersimg/ronaldo.png', intro: 'A Portuguese forward celebrated for his athleticism, heading, and scoring.' },
  { id: 5, name: 'Kylian Mbappé', country: 'France', age: 27, imageUrl: '/playersimg/mbappe.png', intro: 'A French forward whose pace and direct attacking runs make him a constant threat.' },
  { id: 6, name: 'Son Heung-min', country: 'South Korea', age: 34, imageUrl: '/playersimg/son.png', intro: 'A South Korean forward known for his speed, two-footed finishing, and team play.' },
  { id: 7, name: 'Erling Haaland', country: 'Norway', age: 26, imageUrl: '/playersimg/haaland.png', intro: 'A Norwegian striker noted for his strength, acceleration, and instinct in front of goal.' },
  { id: 8, name: 'Mohamed Salah', country: 'Egypt', age: 34, imageUrl: '/playersimg/salah.png', intro: 'An Egyptian forward admired for quick runs, close control, and left-footed finishing.' },
  { id: 9, name: 'Kevin De Bruyne', country: 'Belgium', age: 35, imageUrl: '/playersimg/kevin.png', intro: 'A Belgian midfielder known for his vision, accurate passing, and chance creation.' },
  { id: 10, name: 'Harry Kane', country: 'England', age: 33, imageUrl: '/playersimg/kane.png', intro: 'An English striker valued for his finishing, movement, and chance creation.' },
  { id: 11, name: 'Vinícius Júnior', country: 'Brazil', age: 26, imageUrl: '/playersimg/vinicius.png', intro: 'A Brazilian winger whose pace, dribbling, and creativity make him exciting to watch.' },
  { id: 12, name: 'Jude Bellingham', country: 'England', age: 23, imageUrl: '/playersimg/bellingham.png', intro: 'An English midfielder recognized for his energy, skill, and all-around play.' },
  { id: 13, name: 'Luka Modrić', country: 'Croatia', age: 41, imageUrl: '/playersimg/modric.png', intro: 'A Croatian midfielder celebrated for his composure, passing, and control of play.' },
  { id: 14, name: 'Robert Lewandowski', country: 'Poland', age: 38, imageUrl: '/playersimg/lewandowski.png', intro: 'A Polish striker known for his positioning, movement, and finishing.' },
  { id: 15, name: 'Sadio Mané', country: 'Senegal', age: 34, imageUrl: '/playersimg/mane.png', intro: 'A Senegalese forward admired for his pace, work rate, and direct attacking style.' },
]

const themeStyles = {
  card: {
    border: '1px solid #364258',
    borderRadius: '14px',
    padding: '20px 16px',
    textAlign: 'center',
    boxShadow: '0 5px 14px rgba(0, 0, 0, 0.25)',
    backgroundColor: '#182233',
    fontFamily: 'Arial, sans-serif',
  },
  image: {
    width: '78px',
    height: '78px',
    borderRadius: '50%',
  },
}

function PlayersList() {
  const [search, setSearch] = useState('')
  const [country, setCountry] = useState('All')
  const [selectedPlayer, setSelectedPlayer] = useState(null)
  const [favoriteIds, setFavoriteIds] = useState([])
  const [showFavorites, setShowFavorites] = useState(false)

  const countries = ['All', ...new Set(players.map(player => player.country))]

  const filteredPlayers = players.filter(player =>
    player.name.toLowerCase().includes(search.toLowerCase()) &&
    (country === 'All' || player.country === country) &&
    (!showFavorites || favoriteIds.includes(player.id))
  )

  function toggleFavorite(playerId) {
    setFavoriteIds(previousIds =>
      previousIds.includes(playerId)
        ? previousIds.filter(id => id !== playerId)
        : [...previousIds, playerId]
    )
  }

  return (
    <section className="page inner-page">
      <div className="page-intro-row">
        <div>
          <p className="eyebrow">PROJECT 02 · COMPONENTS &amp; PROPS</p>
          <h1 className="page-title">Player Profiles</h1>
          <p className="page-subtitle">Select a player card to read a short introduction.</p>
        </div>
        <span className="page-number">04 / 05</span>
      </div>

      <div className="project-toolbar">
        <div>
          <span className="eyebrow">THE ROSTER</span>
          <strong>{filteredPlayers.length} players</strong>
        </div>

        <div className="player-filters">
          <input
            value={search}
            onChange={event => {
              setSearch(event.target.value)
              setSelectedPlayer(null)
            }}
            placeholder="Search player…"
            aria-label="Search players"
          />

          <select
            value={country}
            onChange={event => {
              setCountry(event.target.value)
              setSelectedPlayer(null)
            }}
            aria-label="Filter players by country"
          >
            {countries.map(item => <option key={item}>{item}</option>)}
          </select>

          <button
            type="button"
            className={showFavorites ? 'favorite-filter active' : 'favorite-filter'}
            onClick={() => {
              setShowFavorites(!showFavorites)
              setSelectedPlayer(null)
            }}
            aria-pressed={showFavorites}
          >
            {showFavorites ? '★ Favorites' : '☆ Favorites'} ({favoriteIds.length})
          </button>
        </div>
      </div>

      <div className="players-browser">
        <div className="players-roster">
          {filteredPlayers.length > 0 ? (
            <div className="player-grid">
              {filteredPlayers.map(player => (
                <PlayersCard
                  key={player.id}
                  name={player.name}
                  country={player.country}
                  age={player.age}
                  imageUrl={player.imageUrl}
                  styleSettings={themeStyles}
                  onSelect={() => setSelectedPlayer(player)}
                  isFavorite={favoriteIds.includes(player.id)}
                  onToggleFavorite={() => toggleFavorite(player.id)}
                />
              ))}
            </div>
          ) : (
            <p className="no-results">
              {showFavorites
                ? 'No favorites yet. Choose the star on a player card to save one.'
                : 'No players found. Try another name or country.'}
            </p>
          )}
        </div>

        <aside
          className={selectedPlayer ? 'player-intro' : 'player-intro player-intro-empty'}
          aria-live="polite"
        >
          {selectedPlayer ? (
            <>
              <div className="intro-photo">
                {selectedPlayer.imageUrl && (
                  <img
                    src={selectedPlayer.imageUrl}
                    alt=""
                    onError={event => { event.currentTarget.style.display = 'none' }}
                  />
                )}
              </div>

              <div className="intro-copy">
                <p className="eyebrow">PLAYER INTRODUCTION</p>
                <h2>{selectedPlayer.name}</h2>
                <p>{selectedPlayer.intro}</p>

                <div className="intro-facts">
                  <span>
                    <small>COUNTRY</small>
                    <strong>{selectedPlayer.country}</strong>
                  </span>
                  <span>
                    <small>AGE</small>
                    <strong>{selectedPlayer.age}</strong>
                  </span>
                </div>
              </div>

              <button
                className="intro-close"
                onClick={() => setSelectedPlayer(null)}
                aria-label="Close player introduction"
              >
                ×
              </button>
            </>
          ) : (
            <div className="intro-placeholder">
              <span>📰</span>
              <p className="eyebrow">PLAYER SPOTLIGHT</p>
              <strong>Select a player</strong>
              <p>Click any profile card to see a short introduction here.</p>
            </div>
          )}
        </aside>
      </div>

      <div className="class-note">
        <span>✳</span>
        <p>
          This page practices rendering an array with <code>map()</code>,
          reusable components, and passing information through props.
        </p>
      </div>

      <Link className="back-link" to="/">← Home / all projects</Link>
    </section>
  )
}

export default PlayersList