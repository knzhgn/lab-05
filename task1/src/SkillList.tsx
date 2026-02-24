import { Skill } from './types';

// Описываем пропсы: массив навыков (Array type) [cite: 455]
interface SkillListProps {
  skills: Skill[];
}

const SkillList = ({ skills }: SkillListProps) => {
  // Функция для выбора цвета в зависимости от уровня (Task 3) [cite: 466]
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'blue';
      case 'Intermediate': return 'orange';
      case 'Expert': return 'green';
      default: return 'gray';
    }
  };

  return (
    <ul>
      {/* Мапим навыки с уникальным key [cite: 458, 459] */}
      {skills.map((skill) => (
        <li key={skill.id} style={{ color: getLevelColor(skill.level), fontWeight: 'bold' }}>
          {skill.name} — <span>{skill.level}</span>
        </li>
      ))}
    </ul>
  );
};

export default SkillList;