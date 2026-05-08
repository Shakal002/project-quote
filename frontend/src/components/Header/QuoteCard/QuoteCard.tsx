import { Quote } from '../../types';
import styles from './QuoteCard.module.css';

interface Props {
  quote: Quote;
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

const QuoteCard: React.FC<Props> = ({ quote, onDelete, onToggleFavorite }) => {
  return (
    <li className={styles.card}>
      {quote.photo ? (
        <img src={quote.photo} alt={quote.author} className={styles.photo} />
      ) : (
        <div className={styles.photoPlaceholder}>?</div>
      )}
      <div className={styles.content}>
        <p className={styles.text}>«{quote.text}»</p>
        <p className={styles.author}>— {quote.author}</p>
        <span className={styles.category}>
          {quote.category === 'politics' ? 'Политик' : 'Учёный'}
        </span>
      </div>
      <div className={styles.actions}>
        <button
          className={`${styles.favBtn} ${quote.favorite ? styles.favActive : ''}`}
          onClick={() => onToggleFavorite(quote.id)}
          title="В избранное"
        >
          ★
        </button>
        <button
          className={styles.delBtn}
          onClick={() => onDelete(quote.id)}
          title="Удалить"
        >
          ✕
        </button>
      </div>
    </li>
  );
};

export default QuoteCard;