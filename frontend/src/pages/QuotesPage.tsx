import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Quote } from '../../types';
import { initialQuotes } from '../../data/initialQuotes';
import AddQuoteForm from '../../components/AddQuoteForm/AddQuoteForm';
import QuoteCard from '../../components/QuoteCard/QuoteCard';
import Tabs from '../../components/Tabs/Tabs';
import styles from './QuotesPage.module.css';

const TABS = [
  { key: 'all', label: 'Все' },
  { key: 'politics', label: 'Политики' },
  { key: 'science', label: 'Учёные' },
  { key: 'favorites', label: '⭐ Избранное' },
];

const QuotesPage = () => {
  const { user } = useAuth();
  const [quotes, setQuotes] = useState<Quote[]>(initialQuotes);
  const [activeTab, setActiveTab] = useState('all');
  const [showForm, setShowForm] = useState(false);

  const handleAdd = (newQuote: Omit<Quote, 'id'>) => {
    const id = Date.now().toString();
    setQuotes([...quotes, { ...newQuote, id }]);
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    setQuotes(quotes.filter((q) => q.id !== id));
  };

  const handleToggleFavorite = (id: string) => {
    setQuotes(
      quotes.map((q) => (q.id === id ? { ...q, favorite: !q.favorite } : q))
    );
  };

  const filtered = (() => {
    if (activeTab === 'favorites') return quotes.filter((q) => q.favorite);
    if (activeTab === 'all') return quotes;
    return quotes.filter((q) => q.category === activeTab);
  })();

  if (!user) return null; // ProtectedRoute уже проверяет

  return (
    <main className={styles.container}>
      <Tabs tabs={TABS} active={activeTab} onChange={setActiveTab} />
      <button className={styles.addBtn} onClick={() => setShowForm(!showForm)}>
        {showForm ? '− Скрыть форму' : '+ Добавить цитату'}
      </button>

      {showForm && (
        <AddQuoteForm onAdd={handleAdd} onCancel={() => setShowForm(false)} />
      )}

      <ul className={styles.list}>
        {filtered.map((quote) => (
          <QuoteCard
            key={quote.id}
            quote={quote}
            onDelete={handleDelete}
            onToggleFavorite={handleToggleFavorite}
          />
        ))}
      </ul>
    </main>
  );
};

export default QuotesPage;