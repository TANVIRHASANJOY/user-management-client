import React, { useEffect, useState } from 'react';

const Users = () => {
  const [users, setUsers] = useState([]);

  // Load users from server
  useEffect(() => {
    fetch('http://localhost:5000/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error('Error loading users:', err));
  }, []);

  const handleAddUser = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const user = { name, email };

    fetch('http://localhost:5000/users', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(user)
    })
      .then(res => res.json())
      .then(data => {
        setUsers(prev => [...prev, data]);
        e.target.reset();
      })
      .catch(err => console.error('Error adding user:', err));
  };

  return (
    <div>
      <form onSubmit={handleAddUser}>
        <input name="name" type="text" placeholder="Name" required />
        <br />
        <input name="email" type="email" placeholder="Email" required />
        <br />
        <input type="submit" value="Add User" />
      </form>

      <div>
        {users.map(user => (
          <p key={user.id}>
            {user.name} : {user.email}
          </p>
        ))}
      </div>
    </div>
  );
};

export default Users;
