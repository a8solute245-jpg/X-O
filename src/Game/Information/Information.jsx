import PropTypes from 'prop-types';
import { InformationLayout } from './InformationLayout';

// Компонент-контейнер Information
export const Information = ({ currentPlayer, isGameEnded, isDraw }) => {
  let status;
  
  if (isDraw) {
    status = 'Ничья';
  } else if (isGameEnded) {
    status = `Победа: ${currentPlayer === 'X' ? 'X' : 'O'}`;
  } else {
    status = `Ходит: ${currentPlayer === 'X' ? 'X' : 'O'}`;
  }

  return <InformationLayout status={status} />;
};

Information.propTypes = {
  currentPlayer: PropTypes.oneOf(['X', 'O']).isRequired, 
  isGameEnded: PropTypes.bool.isRequired,
  isDraw: PropTypes.bool.isRequired
};