import { useState } from 'react'

function UserTable({ users, ages, onDeleteUser, onUpdateUser }) {
    const [editingUser, setEditingUser] = useState(null);
    const [editingUserId, setEditingUserId] = useState(null);
    const updateUser = (user) => {
        onUpdateUser(user);
        setEditingUser(null);
        setEditingUserId(null);
    };
    const handleSave = () => {
        if (editingUser.name.trim() === '' || 
        editingUser.age === '' ||
        editingUser.nickname.trim() === '') {
        alert('All fields are required');
        return;
        }
        updateUser(editingUser);
    };

    return (
        <table className='table'>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Nickname</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {users.map((user) => (
                    <tr key={user.id}>
                        <td>
                            {editingUser && editingUserId === user.id ? (
                                <input type="text" className='input area' defaultValue={editingUser.name}
                                onChange={(e) => setEditingUser({...editingUser, name: e.target.value})} />
                            ) : (
                                user.name
                            )}
                        </td>
                        <td>
                            {editingUser && editingUserId === user.id ? (
                                <select className='input select' value={editingUser.age}
                                onChange={(e) => setEditingUser({...editingUser, age: e.target.value === '' ? '' : parseInt(e.target.value)})}>
                                    <option value="">Select Age</option>
                                    {ages.map(age => (
                                        <option key={age} value={age}>{age}</option>
                                    ))}
                                </select>
                            ) : (
                                user.age
                            )}
                        </td>
                        <td>
                            {editingUser && editingUserId === user.id ? (
                                <input type="text" className='input area' defaultValue={editingUser.nickname}
                                onChange={(e) => setEditingUser({...editingUser, nickname: e.target.value})} />
                            ) : (
                                user.nickname
                            )}
                        </td>
                        <td className='actions-row'>
                            {editingUser && editingUserId === user.id ? (
                                <>
                                    <button className='action button' onClick={handleSave}>Save</button>
                                    <button className='action button' onClick={() => {
                                        setEditingUser(null);
                                        setEditingUserId(null);
                                    }}>Cancel</button>
                                </>
                            ) : (
                                <>
                                    <button className='action button' onClick={() => {
                                        setEditingUser(user);
                                        setEditingUserId(user.id);
                                    }}>Edit</button>
                                    <button className='action button' onClick={() => onDeleteUser(user.id)}>Delete</button>
                                </>
                            )}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

export default UserTable