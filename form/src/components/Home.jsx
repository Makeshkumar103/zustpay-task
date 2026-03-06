// import React from 'react'


// const Home = ({ name, email, dob, age, setName, setEmail, setDob, setAge, handleSubmit }) => {
    
    
//   return (

//     <div>
//         <h1>Home</h1>
//     </div>
//   )
// }

// export default Home


// i want to post the form data in mongo DB and retrive the form data and display in table. create apis for that. and connect it to mongo DB. [/api/firstapi(post)],[/api/secondapi(get)],[/api/firstdb(post)],[/api/seconddb(get)]



// /api/firstapi(post)
// /api/secondapi(get)
// /api/firstdb(post)
// /api/seconddb(get)

// app
// import { useState } from 'react'
// // import Home from './components/Home'
// import Table from './components/Table'
// import './App.css'

// function App() {
//   const [name, setName] = useState('')
//   const [email, setEmail] = useState('')
//   const [dob, setDob] = useState('')
//   const [age, setAge] = useState('')
//   const [enrollError, setEnrollError] = useState('')

//   const ageNum = Number(age)
//   const canEnroll = age !== '' && !Number.isNaN(ageNum) && ageNum >= 18

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     if (!canEnroll) {
//       setEnrollError(age === '' || Number.isNaN(ageNum) ? 'Please enter your age.' : 'You must be 18 or older to enroll.')
//       return
//     }
//     setEnrollError('')
//     console.log({ name, email, dob, age })
//   }

//   return (
//     <>
//       <div>
//         <h1>Form Data Table</h1>
//         {/* <Home name={name} email={email} dob={dob} age={age} setName={setName} setEmail={setEmail} setDob={setDob} setAge={setAge} handleSubmit={handleSubmit}/> */}
//         <form onSubmit={handleSubmit}>
//           <label htmlFor="name">Name:</label>
//           <input type="text" id="name" name="name" placeholder='Enter your Name' value={name} onChange={(e) => setName(e.target.value)}/>
//           <label htmlFor="email">Email:</label>
//           <input type='email' id="email" name="email" placeholder='Enter your Email ID' value={email} onChange={(e) => setEmail(e.target.value)}/>
//           <label htmlFor='date' >DOB:</label>
//           <input type='date' id="date" name="date" value={dob} onChange={(e) => setDob(e.target.value)}/>
//           <label htmlFor="age">Age:</label>
//           <input type='text' id="age" name="age" placeholder='Enter your age' value={age} onChange={(e) => { setAge(e.target.value); setEnrollError('Above 18 only eligible') }}/>

//           {enrollError && <p style={{ color: 'red' }}>{enrollError}</p>}

//           <button type="submit" disabled={!canEnroll} onClick={handleSubmit}>Submit</button>
//         </form>
//         <Table name={name} email={email} dob={dob} age={age}/>
//       </div>
//     </>
//   )
// }

// export default App

// table
// import React from 'react'

// const Table = ({ name, email, dob, age }) => {
//   return (
//     <div>
//         <table>
//           <thead>
//             <tr>
//               <th>Name</th>
//               <th>Email</th>
//               <th>DOB</th>
//               <th>Age</th>
//             </tr>
//             <tr>
//               <td>{name}</td>
//               <td>{email}</td>
//               <td>{dob}</td>
//               <td>{age}</td>
//             </tr>
//             <tr>
//             {/* {
//                 datas.map(
//                     <td>{data.name}</td>
//                     <td>{data.email}</td>
//                     <td>{data.dob}</td>
//                     <td>{data.age}</td>
//                 )
//             } */}
//             </tr>
//           </thead>
//         </table>
//     </div>
//   )
// }

// export default Table

// css
// :root {
//   font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
//   line-height: 1.5;
//   font-weight: 400;

//   color-scheme: light dark;
//   /* color: rgba(255, 255, 255, 0.87); */
//   /* background-color: #242424; */

//   font-synthesis: none;
//   text-rendering: optimizeLegibility;
//   -webkit-font-smoothing: antialiased;
//   -moz-osx-font-smoothing: grayscale;
// }

// #root {
//   max-width: 1280px;
//   margin: 0 auto;
//   padding: 2rem;
//   text-align: center;
// }

// a {
//   font-weight: 500;
//   color: #646cff;
//   text-decoration: inherit;
// }
// a:hover {
//   color: #535bf2;
// }

// body {
//   margin: 0;
//   display: flex;
//   place-items: center;
//   min-width: 320px;
//   min-height: 100vh;
//   background-color: gray;

// }

// h1 {
//   font-size: 3.2em;
//   line-height: 1.1;
// }


// form {
//   display: flex;
//   flex-direction: column;
//   flex-wrap: wrap;
//   flex-grow: 1;
//   gap: 1rem;
//   max-width: 600px;
//   margin: 0 auto;
// }

// label {
//   text-align: left;
//   font-weight: 500;
// }

// input {
//   padding: 0.6em 1em;
//   font-size: 1em;
//   border: 1px solid #ccc;
//   border-radius: 8px;
//   font-family: inherit;
//   transition: border-color 0.25s;
// }
// input:focus,
// input:focus-visible {
//   outline: 4px auto -webkit-focus-ring-color;
//   border-color: #646cff;
// }


// button {
//   border-radius: 8px;
//   border: 1px solid transparent;
//   padding: 0.6em 1.2em;
//   font-size: 1em;
//   font-weight: 500;
//   font-family: inherit;
//   background-color: #6139f0;
//   cursor: pointer;
//   transition: border-color 0.25s;
// }

// button:hover {
//   border-color: #646cff;
// }

// button:focus,
// button:focus-visible {
//   outline: 4px auto -webkit-focus-ring-color;
// }

// table,tr,th,td {
//   width: 100%;
//   border-collapse: collapse;
//   margin-top: 2rem;
//   border: 2px solid #8a8787;
//   padding: 0.5rem;
//   text-align: left;
// }

