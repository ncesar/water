import './App.css'

const BUTTONS = [
  { label: 'Eu', image: '/images/eu.png' },
  { label: 'Quero', image: '/images/quero.png' },
  { label: 'Beber', image: '/images/beber.png' },
  { label: 'Agua', image: '/images/agua.png' },
]

function speak(text) {
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'pt-BR'
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(utterance)
}

function App() {
  return (
    <div className="grid">
      {BUTTONS.map((btn) => (
        <button key={btn.label} className="card" onClick={() => speak(btn.label)}>
          <img src={btn.image} alt={btn.label} />
          {/* <span>{btn.label}</span> */}
        </button>
      ))}
    </div>
  )
}

export default App
