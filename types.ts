
export interface TutorConfig {
  subject: string;
  grade: string;
  learningPace: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'ai';
}
