import React, { useState } from 'react'
import axios from 'axios'

const ProfileForm = ({ onSuccess }) => {
  const [preview, setPreview] = useState(null)
  const [imageFile, setImageFile] = useState(null)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setImageFile(file)
      const reader = new FileReader()
      reader.onloadend = () => setPreview(reader.result)
      reader.readAsDataURL(file)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const base64image = await toBase64(imageFile)
      const payload = {
        name: formData.name,
        email: formData.email,
        image: base64image,
      }

      const res = await axios.post('https://reqres.in/api/users', payload)
      if (res.status === 201 || res.status === 200) {
        onSuccess({ ...payload, phone: formData.phone })
      } else {
        setError('Submission failed!')
      }
    } catch (err) {
      setError('API Error: ' + err.message)
    }

    setLoading(false)
  }

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => resolve(reader.result)
      reader.onerror = reject
    })

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md w-80 h-130 hover:translate-2 hover:bg-blue-300">
      <h2 className="text-xl text-black font-bold mb-4">Create Your Profile</h2>

      <div className="flex flex-col items-center mb-4 text-black">
        {preview ? (
          <img src={preview} className="w-24 h-24 rounded-full object-cover text-black" alt="preview" />
        ) : (
          <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-sm text-gray-500">
            No Image
          </div>
        )}
        <input
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleImageChange}
          className="mt-2 text-black"
          required
        />
      </div>

      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        className="w-full border px-3 py-2 mb-2 rounded"
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        className="w-full border px-3 py-2 mb-2 rounded"
        required
      />

      <input
        type="tel"
        name="phone"
        placeholder="Phone"
        value={formData.phone}
        onChange={handleChange}
        className="w-full border px-3 py-2 mb-4 rounded"
        required
      />

      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

      <button
        type="submit"
        className="w-[150px] h-[40px] m-[35px] bg-blue-500 text-white py-2 rounded hover:bg-purple-600"
        disabled={loading}
      >
        {loading ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  )
}

export default ProfileForm
