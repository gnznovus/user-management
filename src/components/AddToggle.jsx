import { useState } from 'react'

function AddToggle({ onAddUser, ages }) {
  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [nickname, setNickname] = useState('');
  const user = {
    id: crypto.randomUUID(),
    name: name,
    age: age,
    nickname: nickname
  };
  const addUser = (user) => {
    if (user.name.trim() === '' || 
    user.age === '' ||
    user.nickname.trim() === '') {
      alert('All fields are required');
      return;
    }
    onAddUser(user);
    setName('');
    setAge('');
    setNickname('');
  };

  return (
    <div className='add-container'>
    {isAdding && 
        (<div className='toggle-container'>
          <input type="text" className='input area' placeholder='Enter user Name' value={name} onChange={(e) => setName(e.target.value)} />
          <select className='input select' value={age} onChange={(e) => setAge(e.target.value)}>
            <option value="">Select Age</option>
            {ages.map(age => (
              <option key={age} value={age}>{age}</option>
            ))}
          </select>
          <input type="text" className='input area ' placeholder='Enter user Nickname' value={nickname} onChange={(e) => setNickname(e.target.value)} />
          <button onClick={() => addUser(user)} className='add button'>Save</button>
          <button onClick={() => setIsAdding(false)} className='cancel button'>Cancel</button>
        </div>)}
        <button onClick={() => setIsAdding(true)} className='add-toggle'>Add User</button>
    </div>
  );
}

export default AddToggle