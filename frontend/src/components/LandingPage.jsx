import React from 'react'

const LandingPage = ({ onStart }) => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-6">Welcome to Profile Creator</h1>
      <button onClick={onStart} className="bg-blue-900 text-white px-6 py-2 border-8 rounded-lg hover:bg-blue-600">
        Create Profile
      </button>
    </div>
  )
}

export default LandingPage
