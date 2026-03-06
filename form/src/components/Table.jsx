import React from 'react'

const Table = ({ records = [] }) => {
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>DOB</th>
            <th>Age</th>
          </tr>
        </thead>
        <tbody>
          {records.length === 0 ? (
            <tr>
              <td colSpan={4}>No form data yet. Submit the form to add entries.</td>
            </tr>
          ) : (
            records.map((row) => (
              <tr key={row._id}>
                <td>{row.name}</td>
                <td>{row.email}</td>
                <td>{row.dob}</td>
                <td>{row.age}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Table
