import { useState } from 'react';
import styles from './AddQuoteForm.module.css';

interface Props {
  onAdd: (quote: { text: string; author: string; photo?: string; category: 'politics' | 'science'; favorite: boolean }) => void;
  onCancel: () => void;
}

const AddQuoteForm: React.FC<Props> = ({ onAdd, onCancel }) => {
  const [text, setText] = useState('');
  const [author, setAuthor] = useState('');
  const [photo, setPhoto] = useState('');
  const [category, setCategory] = useState<'politics' | 'science'>('politics');
  const [errors, setErrors] = useState<{ text?: string; author?: string }>({});

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!text.trim()) newErrors.text = 'Введите текст цитаты';
    if (!author.trim()) newErrors.author = 'Укажите автора';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onAdd({
        text: text.trim(),
        author: author.trim(),
        photo: photo.trim() || undefined,
        category,
        favorite: false,
      });
      setText('');
      setAuthor('');
      setPhoto('');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label>Текст цитаты</label>
        <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} />
        {errors.text && <span className={styles.error}>{errors.text}</span>}
      </div>
      <div className={styles.field}>
        <label>Автор</label>
        <input value={author} onChange={(e) => setAuthor(e.target.value)} />
        {errors.author && <span className={styles.error}>{errors.author}</span>}
      </div>
      <div className={styles.field}>
        <label>Ссылка на фото (необязательно)</label>
        <input value={photo} onChange={(e) => setPhoto(e.target.value)} placeholder="https://..." />
      </div>
      <div className={styles.field}>
        <label>Категория</label>
        <select value={category} onChange={(e) => setCategory(e.target.value as 'politics' | 'science')}>
          <option value="politics">Политики</option>
          <option value="science">Учёные</option>
        </select>
      </div>
      <div className={styles.buttons}>
        <button type="submit">Сохранить</button>
        <button type="button" onClick={onCancel} className={styles.cancelBtn}>
          Отмена
        </button>
      </div>
    </form>
  );
};

export default AddQuoteForm;