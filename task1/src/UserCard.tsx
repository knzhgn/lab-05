import React from 'react';
import { User } from './types';

// Ch. 6, p. 98: Описываем пропсы компонента
interface UserCardProps {
  user: User;
  isActive?: boolean; // Опциональный проп [cite: 434]
  children: React.ReactNode; // Любой рендерируемый контент [cite: 381, 434]
}

const UserCard = ({ user, isActive = true, children }: UserCardProps) => {
  return (
    <div style={{ opacity: isActive ? 1 : 0.5, border: '1px solid #ccc', padding: '10px', margin: '10px' }}>
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Age: {user.age}</p>
      <div className="bio-section">
        {children}
      </div>
    </div>
  );
};

export default UserCard;