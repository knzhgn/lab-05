import UserCard from './UserCard';
import SkillList from './SkillList';
import { User, Skill } from './types';

function App() {
  const sampleUser: User = {
    name: "Nurgazy",
    email: "nurgazy@mail.com",
    age: 21
  };

  const sampleSkills: Skill[] = [
    { id: 1, name: "React", level: "Intermediate" },
    { id: 2, name: "TypeScript", level: "Beginner" }
  ];

  return (
    <div>
      <h1>Lab 5.1: Typed Components</h1>
      <UserCard user={sampleUser} isActive={true}>
        <p>Bio: Student learning TypeScript and React.</p>
        <SkillList skills={sampleSkills} />
      </UserCard>
    </div>
  );
}

export default App;