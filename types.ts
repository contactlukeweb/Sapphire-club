
export interface Service {
  id: string;
  title: string;
  description: string;
  price?: string;
  icon: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Event {
  id: string;
  date: string;
  title: string;
  description: string;
  image: string;
}
