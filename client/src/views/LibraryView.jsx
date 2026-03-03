import { useEffect, useState } from 'react';
import { addGame, editHours, getGames, removeGame } from '../api';
import AlertMessage from '../components/AlertMessage';
import GameCard from '../components/GameCard';
import GameForm from '../components/GameForm';

function LibraryView() {
  const [games, setGames] = useState([]);
  const [alert, setAlert] = useState(null);

  function showAlert(message, type) {
    setAlert({ message, type });
    setTimeout(() => setAlert(null), 3000);
  }

  async function loadGames() {
    try {
      const result = await getGames();
      setGames(result.data || []);
    } catch (error) {
      showAlert(error.message, 'error');
    }
  }

  async function createGame(payload) {
    try {
      const result = await addGame(payload);
      showAlert(`${result.data.title} added to your library!`, 'success');
      loadGames();
    } catch (error) {
      showAlert(error.message, 'error');
    }
  }

  async function deleteGame(id) {
    if (!window.confirm('Are you sure you want to delete this game?')) return;

    try {
      const result = await removeGame(id);
      showAlert(`${result.data.title} removed from your library`, 'success');
      loadGames();
    } catch (error) {
      showAlert(error.message, 'error');
    }
  }

  async function updateHours(game) {
    const currentHours = Number(game.hoursPlayed || 0);
    const nextHours = window.prompt('Update hours played for this game:', String(currentHours));

    if (nextHours === null) return;

    const parsed = Number(nextHours);
    if (Number.isNaN(parsed) || parsed < 0) {
      showAlert('Please enter a valid number', 'error');
      return;
    }

    try {
      await editHours(game._id, parsed);
      showAlert(`Hours played updated to ${parsed}!`, 'success');
      loadGames();
    } catch (error) {
      showAlert(error.message, 'error');
    }
  }

  useEffect(() => {
    loadGames();
  }, []);

  return (
    <section>
      <h1>My Game Library</h1>
      <AlertMessage alert={alert} />
      <div className="split-layout">
        <div>
          <h2>Your Games</h2>
          {games.length === 0 ? (
            <div className="empty-state">No games in your library yet. Add one to get started!</div>
          ) : (
            <div className="game-grid">
              {games.map((game) => (
                <GameCard
                  key={game._id}
                  game={game}
                  source="local"
                  onDelete={deleteGame}
                  onEditHours={updateHours}
                />
              ))}
            </div>
          )}
        </div>
        <GameForm onSubmit={createGame} />
      </div>
    </section>
  );
}

export default LibraryView;
