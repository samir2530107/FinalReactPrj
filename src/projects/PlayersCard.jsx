import { useState } from 'react'

function PlayersCard({
  name,
  country,
  age,
  imageUrl,
  styleSettings,
  onSelect,
  isFavorite,
  onToggleFavorite,
}) {
  const [imageFailed, setImageFailed] = useState(false)
  const initials = name
    .split(' ')
    .map(part => part[0])
    .slice(0, 2)
    .join('')

  function getGreeting() {
    return `Hello, ${name}!`
  }

  return (
    <article className="player-card-wrap" style={styleSettings.card}>
      <button
        type="button"
        className="player-card"
        onClick={onSelect}
        aria-label={`Read about ${name}`}
      >
        <span className="player-avatar" style={styleSettings.image}>
          {imageUrl && !imageFailed ? (
            <img
              src={imageUrl}
              alt=""
              onError={() => setImageFailed(true)}
            />
          ) : initials}
        </span>

        <span className="player-greeting">{getGreeting()}</span>
        <span className="player-name">{name}</span>
        <span className="player-meta">
          {country} <span>·</span> Age {age}
        </span>
        <span className="player-badge">FOOTBALL · SELECT FOR BIO</span>
      </button>

      <button
        type="button"
        className={isFavorite ? 'favorite-toggle is-favorite' : 'favorite-toggle'}
        onClick={onToggleFavorite}
        aria-pressed={isFavorite}
        aria-label={isFavorite ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
        title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        {isFavorite ? '★' : '☆'}
      </button>
    </article>
  )
}

export default PlayersCard