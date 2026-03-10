import { useState } from 'react';
import PropTypes from 'prop-types';
import { GameLayout } from './GameLayout';

const WIN_PATTERNS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

export const Game = () => {
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [isGameEnded, setIsGameEnded] = useState(false);
  const [isDraw, setIsDraw] = useState(false);
  const [field, setField] = useState(Array(9).fill(''));

  const checkWinner = (currentField) => {
    for (let i = 0; i < WIN_PATTERNS.length; i++) {
      const [a, b, c] = WIN_PATTERNS[i];
      if (
        currentField[a] &&
        currentField[a] === currentField[b] &&
        currentField[a] === currentField[c]
      ) {
        return currentField[a];
      }
    }
    return null;
  };

  const checkDraw = (currentField) => {
    return currentField.every(cell => cell !== '');
  };

  const handleCellClick = (index) => {
    if (isGameEnded || isDraw || field[index] !== '') {
      return;
    }

    const newField = [...field];
    newField[index] = currentPlayer;

    const winner = checkWinner(newField);
    
    if (winner) {
      setField(newField);
      setIsGameEnded(true);
    } else {
      const isDrawGame = checkDraw(newField);
      
      if (isDrawGame) {
        setField(newField);
        setIsDraw(true);
      } else {
        setField(newField);
        setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
      }
    }
  };

  const handleReset = () => {
    setCurrentPlayer('X');
    setIsGameEnded(false);
    setIsDraw(false);
    setField(Array(9).fill(''));
  };

  return (
    <GameLayout
      currentPlayer={currentPlayer}
      isGameEnded={isGameEnded}
      isDraw={isDraw}
      field={field}
      onCellClick={handleCellClick}
      onReset={handleReset}
    />
  );
};

// PropTypes для Game (добавляем, даже если пустые)
Game.propTypes = {};