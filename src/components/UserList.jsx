import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL
console.log('API URL:', import.meta.env.VITE_API_URL)

const UserList = ({ users, fetchUsers }) => {
  const navigate = useNavigate()

  const selectUser = (id) => {
    console.log('selectUser')
    navigate(`/edit/${id}`)
  }
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete?')) {
      await axios.delete(`${API_URL}/${id}`)
      fetchUsers()
    }
  }

  return (
    <div>
      <h2>Users List</h2>
      {users.map((user) => (
        <div
          key={user._id}
          style={{
            border: '1px solid #ccc',
            padding: '10px',
            marginBottom: '10px',
          }}>
          <p>
            <strong>Name:</strong> {user.name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Phone:</strong> {user.phone}
          </p>
          <p>
            <strong>Address:</strong> {user.address}
          </p>
          <p>
            <strong>Testing:</strong> {user.testing}
          </p>
          <button onClick={() => selectUser(user.id)}>Edit</button>
          <button onClick={() => handleDelete(user._id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}

export default UserList
