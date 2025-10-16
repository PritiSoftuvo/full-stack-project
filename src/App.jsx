import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import UserForm from './components/UserForm'
import Listing from './components/Listing'

function App() {
  return (
    <Router>
      <div style={{ padding: '20px' }}>
        <h1>React CRUD Application with MongoDB</h1>
        <Routes>
          <Route path="/" element={<Listing />} />{' '}
          <Route path="/add" element={<UserForm />} />{' '}
          {/* Route for adding a new user */}
          <Route path="/edit/:id" element={<UserForm />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
