// src/UserTable.js
import React from 'react';

function UserTable() {
  const users = [
    { id: 101, name: 'Alice', age: 28 },
    { id: 102, name: 'Bob', age: 34 },
    { id: 103, name: 'Charlie', age: 22 },
    { id: 104, name: 'Diana', age: 30 },
  ];

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>👥 User Table</h2>
      <table style={{ margin: '0 auto', borderCollapse: 'collapse', width: '60%' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th style={{ border: '1px solid #ccc', padding: '10px' }}>Name</th>
            <th style={{ border: '1px solid #ccc', padding: '10px' }}>Age</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <React.Fragment key={user.id}>
              <tr>
                <td style={{ border: '1px solid #ccc', padding: '10px' }}>{user.name}</td>
                <td style={{ border: '1px solid #ccc', padding: '10px' }}>{user.age}</td>
              </tr>
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserTable;