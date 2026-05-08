import type { Quote } from '../types/index.ts';

export const initialQuotes: Quote[] = [
  {
    id: '1',
    text: 'Успех — это способность идти от поражения к поражению, не теряя энтузиазма.',
    author: 'Уинстон Черчилль',
    category: 'politics',
    photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Sir_Winston_Churchill_-_19086236948.jpg/440px-Sir_Winston_Churchill_-_19086236948.jpg',
    favorite: false,
  },
  {
    id: '2',
    text: 'Образование — это то, что остаётся после того, как забываешь всё выученное в школе.',
    author: 'Альберт Эйнштейн',
    category: 'science',
    photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Albert_Einstein_Head.jpg/440px-Albert_Einstein_Head.jpg',
    favorite: false,
  },
  {
    id: '3',
    text: 'Всё кажется невозможным, пока это не сделано.',
    author: 'Нельсон Мандела',
    category: 'politics',
    photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Nelson_Mandela_1994.jpg/440px-Nelson_Mandela_1994.jpg',
    favorite: false,
  },
  {
    id: '4',
    text: 'Ничто в жизни не надо бояться, надо только понять.',
    author: 'Мария Кюри',
    category: 'science',
    photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Marie_Curie_c._1920s.jpg/440px-Marie_Curie_c._1920s.jpg',
    favorite: false,
  },
  {
    id: '5',
    text: 'У меня есть мечта...',
    author: 'Мартин Лютер Кинг',
    category: 'politics',
    photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Martin_Luther_King%2C_Jr..jpg/440px-Martin_Luther_King%2C_Jr..jpg',
    favorite: false,
  },
];