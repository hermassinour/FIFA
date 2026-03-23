import './App.css';
import PlayersList from './PlayersList';

function App() {
  return (
    <main className="app-shell">
      <section className="hero">
        <p className="eyebrow">FIFA Ultimate Team</p>
        <h1>Cartes de Joueurs</h1>
        <p className="hero-copy">
          Une galerie React de stars du football construite avec
          react-bootstrap.
        </p>
      </section>
      <PlayersList />
    </main>
  );
}

export default App;
