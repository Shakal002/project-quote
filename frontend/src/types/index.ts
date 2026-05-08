export interface Quote {
  id: string;
  text: string;
  author: string;
  category: 'politics' | 'science';
  photo?: string;
  favorite: boolean;
}

export interface User {
  name: string;
  email: string;
}