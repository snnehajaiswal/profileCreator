import React from 'react'

const SuccessPage = ({ data }) => {
  return (
    <div className="text-center p-6 bg-white rounded-xl shadow-md w-96">
      <h2 className="text-2xl font-bold mb-4 text-green-600">Profile Created Successfully!</h2>
      <img src={data.image} alt="profile" className="w-24 h-24 rounded-full mx-auto mb-4 object-cover" />
      <p><strong>Name:</strong> {data.name}</p>
      <p><strong>Email:</strong> {data.email}</p>
      <p><strong>Phone:</strong> {data.phone}</p>
    </div>
  )
}

export default SuccessPage
