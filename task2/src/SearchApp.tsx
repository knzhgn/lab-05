import React, { useState } from 'react';
import { User } from './types'; // 

// Данные для инициализации (Task 1) [cite: 339]
const INITIAL_DATA: User[] = [
  { name: "Alice", email: "alice@mail.com", age: 25 },
  { name: "Bob", email: "bob@mail.com", age: 30 },
  { name: "Charlie", email: "charlie@mail.com", age: 35 },
  { name: "David", email: "david@mail.com", age: 28 },
  { name: "Eve", email: "eve@mail.com", age: 22 }
];

const SearchApp = () => {
  // Task 1: Типизация стейта через Generics [cite: 345, 346, 347]
  const [users] = useState<User[]>(INITIAL_DATA);
  const [filteredUsers, setFilteredUsers] = useState<User[]>(INITIAL_DATA);
  const [searchTerm, setSearchTerm] = useState<string>("");

  // Task 2: Обработчик поиска с типом React.ChangeEvent [cite: 355, 356]
  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const term = event.target.value;
    setSearchTerm(term);

    // Фильтрация списка (Task 2) [cite: 360, 361, 362]
    setFilteredUsers(
      users.filter((u) => 
        u.name.toLowerCase().includes(term.toLowerCase())
      )
    );
  };

  // Task 2: Обработчик кнопки очистки (React.MouseEvent) [cite: 368, 369, 371]
  const handleClear = (event: React.MouseEvent<HTMLButtonElement>) => {
    setSearchTerm("");
    setFilteredUsers(users);
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ddd' }}>
      <h3>User Search System</h3>
      
      <input 
        type="text" 
        placeholder="Type to filter..." 
        value={searchTerm} 
        onChange={handleSearch} 
      />
      <button onClick={handleClear}>Clear</button>

      <div style={{ marginTop: '20px' }}>
        {/* Task 3: Обработка пустого результата [cite: 380] */}
        {filteredUsers.length === 0 ? (
          <p>No results found [cite: 380]</p>
        ) : (
          filteredUsers.map((user) => (
            <div key={user.email} style={{ borderBottom: '1px solid #eee' }}>
              <strong>{user.name}</strong> — {user.email} (Age: {user.age})
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SearchApp;