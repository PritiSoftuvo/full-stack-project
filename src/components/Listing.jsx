import React, { useEffect, useState } from 'react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL

const Listing = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const response = await axios.get(`${API_URL}/api/users`)
      setUsers(response.data) // Set the users in state
      console.log('✅ Users fetched:', response.data)
    } catch (error) {
      console.error(
        '❌ Error fetching users:',
        error.response?.data || error.message
      )
      alert('Error fetching users!')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <div>
      <h2>User List</h2>
      {loading ? 'Loading...' : users.length === 0 ? 'No users found.' : null}

      <table
        border="1"
        style={{
          width: '100%',
          textAlign: 'left',
          borderCollapse: 'collapse',
        }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Testing</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.address}</td>
              <td>
                <button>Edit</button>
                <button>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Listing
