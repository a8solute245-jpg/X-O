import { Game } from './Game/Game';  // Исправленный путь!
import styles from './App.module.css';

export const App = () => {
  return (
    <div className={styles.app}>
      <Game />
    </div>
  );
};