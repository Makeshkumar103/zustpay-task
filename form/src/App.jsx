import { useState, useEffect } from 'react'
// import Home from './components/Home'
import Table from './components/Table'
import './App.css'

const API_BASE = '/api'

function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [dob, setDob] = useState('')
  const [age, setAge] = useState('')
  const [enrollError, setEnrollError] = useState('')
  const [tableData, setTableData] = useState([])
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const ageNum = Number(age)
  const canEnroll = age !== '' && !Number.isNaN(ageNum) && ageNum >= 18

  // GET /api/secondapi - fetch form data from MongoDB for table
  const fetchTableData = async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/secondapi`)
      const json = await res.json()
      if (json.success) setTableData(json.data)
    } catch {
      setSubmitError('Failed to load table data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTableData()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!canEnroll) {
      setEnrollError(age === '' || Number.isNaN(ageNum) ? 'Please enter your age.' : 'You must be 18 or older to enroll.')
      return
    }
    setEnrollError('')
    setSubmitError('')
    try {
      const res = await fetch(`${API_BASE}/firstapi`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, dob, age: ageNum }),
      })
      const json = await res.json()
      if (!json.success) throw new Error(json.error || 'Submit failed')
      setName('')
      setEmail('')
      setDob('')
      setAge('')
      fetchTableData()
    } catch (err) {
      setSubmitError(err.message || 'Failed to save form')
    }
  }

  return (
    <>
      <div>
        <h1>Form Data Table</h1>
        {/* <Home name={name} email={email} dob={dob} age={age} setName={setName} setEmail={setEmail} setDob={setDob} setAge={setAge} handleSubmit={handleSubmit}/> */}
        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" name="name" placeholder='Enter your Name' value={name} onChange={(e) => setName(e.target.value)} />
          <label htmlFor="email">Email:</label>
          <input type='email' id="email" name="email" placeholder='Enter your Email ID' value={email} onChange={(e) => setEmail(e.target.value)} />
          <label htmlFor='date' >DOB:</label>
          <input type='date' id="date" name="date" value={dob} onChange={(e) => setDob(e.target.value)} />
          <label htmlFor="age">Age:</label>
          <input type='text' id="age" name="age" placeholder='Enter your age' value={age} onChange={(e) => { setAge(e.target.value); setEnrollError('Above 18 only eligible') }} />

          {enrollError && <p style={{ color: 'red' }}>{enrollError}</p>}

          {submitError && <p style={{ color: 'red' }}>{submitError}</p>}
          <button type="submit" disabled={!canEnroll}>Submit</button>
        </form>
        {loading ? <p>Loading...</p> : <Table records={tableData} />}
      </div>


      <Fro m

        handleSubmit={handleSubmit}
      />
    </>
  )
}

export default App
