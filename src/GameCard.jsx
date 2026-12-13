import './GameCard.css'

function GameCard({ name, emoji, rating }) {
  return (
    <article className="game-card">
      <div className="game-card-emoji" aria-hidden="true">
        {emoji}
      </div>
      <h2 className="game-card-title">{name}</h2>
      <div className="game-card-rating">
        <span className="game-card-star" aria-hidden="true">★</span>
        <span className="game-card-score">{rating}</span>
        <span className="game-card-max">/ 10</span>
      </div>
    </article>
  )
}

export default GameCard
