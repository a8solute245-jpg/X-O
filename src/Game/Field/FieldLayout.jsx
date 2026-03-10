import PropTypes from 'prop-types';
import styles from './Field.module.css';

export const FieldLayout = ({ field, onCellClick, isGameEnded }) => {
  return (
    <div className={styles.field}>
      {field.map((cell, index) => (
        <button
          key={index}
          className={`${styles.cell} ${cell === 'X' ? styles.x : cell === 'O' ? styles.zero : ''}`}
          onClick={() => onCellClick(index)}
          disabled={isGameEnded || cell !== ''}
        >
          {cell === 'X' ? 'X' : cell === 'O' ? 'O' : ''}
        </button>
      ))}
    </div>
  );
};

FieldLayout.propTypes = {
  field: PropTypes.arrayOf(PropTypes.string).isRequired,
  onCellClick: PropTypes.func.isRequired,
  isGameEnded: PropTypes.bool.isRequired
};