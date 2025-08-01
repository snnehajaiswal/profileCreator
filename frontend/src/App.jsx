import React, { useState } from 'react'
import LandingPage from './components/LandingPage'
import ProfileForm from './components/ProfileForm'
import SuccessPage from './components/SuccessPage'

const App = () => {
  const [screen, setScreen] = useState('landing')
  const [submittedData, setSubmittedData] = useState(null)

  return (
    <div className="min-h-screen bg-black-100 flex items-center justify-center">
      {screen === 'landing' && <LandingPage onStart={() => setScreen('form')} />}
      {screen === 'form' && (
        <ProfileForm
          onSuccess={(data) => {
            setSubmittedData(data)
            setScreen('success')
          }}
        />
      )}
      {screen === 'success' && <SuccessPage data={submittedData} />}
    </div>
  )
}

export default App
