import React, { useState } from 'react'
import axios from 'axios'
import { Button, TextField } from '@mui/material'
import PhoneInput from 'react-phone-number-input'
import 'react-phone-number-input/style.css'
import ReactQuill from 'react-quill-new'
import 'react-quill-new/dist/quill.snow.css'
import { toast } from 'react-toastify'

const API_URL = import.meta.env.VITE_API_URL
console.log(API_URL, 'API_URLAPI_URLAPI_URL')

const UserForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    testing: '',
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault() // Prevents the form from refreshing the page
    console.log('Hiiiiiiiiiiiii')

    try {
      const response = await axios.post(`${API_URL}/api/users`, formData)
      console.log('✅ User created:', response.data)

      // Show success toast notification
      toast.success('User added successfully!', {
        position: 'top-right',
        autoClose: 2000,

        closeButton: true,
      })

      // Clear the form fields after submission
      setFormData({
        name: '',
        email: '',
        phone: '',
        address: '',
        testing: '',
      })

      console.log(setFormData, '===============')
    } catch (error) {
      console.error(
        '❌ Error creating user:',
        error.response?.data || error.message
      )
      toast.error('Error creating user!', {
        position: 'top-right',
        autoClose: 2000,

        closeButton: true,
      })
    }
  }

  console.log(formData, '===========formData=-============')

  return (
    <>
      <form onSubmit={handleSubmit}>
        {' '}
        {/* Wrap the form elements inside a <form> */}
        <TextField
          id="outlined-basic"
          label="Name"
          variant="outlined"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <br />
        <br />
        <TextField
          name="email"
          id="outlined-basic"
          label="Email"
          variant="outlined"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <br />
        <br />
        <PhoneInput
          name="phone"
          id="outlined-basic"
          label="Phone Number"
          value={formData.phone}
          onChange={(e) =>
            setFormData({
              ...formData,
              phone: e,
            })
          }
          required
        />
        <br />
        <br />
        <TextField
          name="address"
          id="outlined-basic"
          label="Address"
          value={formData.address}
          onChange={handleChange}
        />
        <br />
        <br />
        <ReactQuill
          name="testing"
          id="outlined-basic"
          label="Testing"
          value={formData.testing}
          onChange={(e) =>
            setFormData({
              ...formData,
              testing: e,
            })
          }
        />
        <br />
        <br />
        <Button type="submit" variant="contained">
          Create
        </Button>
      </form>

      {/* Toast Container where notifications will be rendered */}
      <ToastContainer />
    </>
  )
}

export default UserForm
