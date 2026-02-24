// Ch. 6, p. 96: Интерфейс для данных пользователя
export interface User {
  name: string;
  email: string;
  age: number;
}

// Ch. 6, p. 97: Алиас для уровней навыков (Union type)
export type SkillLevel = 'Beginner' | 'Intermediate' | 'Expert';

// Интерфейс для отдельного навыка
export interface Skill {
  id: number;
  name: string;
  level: SkillLevel;
}