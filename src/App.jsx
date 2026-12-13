import GameCard from './GameCard'
import './App.css'

function App() {
  return (
    <main className="app-container">
      <header className="app-header">
        <span className="app-badge">Sevimli o'yinlar</span>
        <h1 className="app-title">Top 3 O'yinlarim</h1>
        <p className="app-subtitle">
          React komponentlari va props yordamida yaratilgan o'yin kartochkalari
        </p>
      </header>

      <section className="cards-grid">
        <GameCard name="Minecraft" emoji="⛏️" rating={9.8} />
        <GameCard name="Counter-Strike 2" emoji="🎯" rating={9.2} />
        <GameCard name="GTA V" emoji="🚗" rating={9.6} />
      </section>
    </main>
  )
}

export default App
