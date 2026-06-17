import { useState, useEffect } from 'react'
import './App.css'
import UserTable from './components/UserTable'
import AddToggle from './components/AddToggle'

function App() {
  const ages = Array.from({ length: 100 }, (_, i) => i + 1);
  const [users, setUsers] = useState(() => {
    const saveUser = localStorage.getItem('users');
    return saveUser
      ? JSON.parse(saveUser)
      : [
          {
            id: crypto.randomUUID(),
            name: 'Mr A',
            age: 25,
            nickname: 'A'
          }
        ];
  });
  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);
  const addUser = (user) => {
    setUsers(prev => [...prev, user]);
  };
  const deleteUser = (id) => {
    setUsers(prev => prev.filter(user => user.id !== id));
  };
  const updateUser = (editUser) => {
    setUsers(prev => prev.map(user => user.id === editUser.id ? editUser : user));
  }


  return (
    <div className="App">
      <h2>User Management</h2>
      <UserTable
        users={users}
        ages={ages}
        onDeleteUser={deleteUser}
        onUpdateUser={updateUser}
      />

      <AddToggle
        onAddUser={addUser}
        ages={ages}
      />
    </div>
  )
}
export default App
