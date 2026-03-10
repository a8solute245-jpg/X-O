import PropTypes from 'prop-types';
import styles from './Information.module.css';

export const InformationLayout = ({ status }) => {
  return (
    <div className={styles.information}>
      <p className={styles.status}>{status}</p>
    </div>
  );
};

InformationLayout.propTypes = {
  status: PropTypes.string.isRequired
};