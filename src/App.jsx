import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [students, setStudents] = useState([])
  const [originalStudents, setOriginalStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [showLowOnly, setShowLowOnly] = useState(false)
  const [selectedId, setSelectedId] = useState(null)
  const [isSorted, setIsSorted] = useState(false)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        const formatted = data.map(user => ({
          id: user.id,
          name: user.name,
          attendance: Math.floor(Math.random() * 101),
          status: Math.random() > 0.4 ? 'Present' : 'Absent'
        }))
        setStudents(formatted)
        setOriginalStudents(formatted)
        setLoading(false)
      })
  }, [])

  const handleToggleSort = () => {
    if (isSorted) {
      setStudents([...originalStudents])
    } else {
      const sorted = [...students].sort((a, b) => b.attendance - a.attendance)
      setStudents(sorted)
    }
    setIsSorted(!isSorted)
  }

  const displayList = students.filter(s => {
    const matchesStatus = filter === 'All' || s.status === filter
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesToggle = showLowOnly ? s.attendance < 75 : true
    return matchesStatus && matchesSearch && matchesToggle
  })

  return (
    <div className="app-container">
      <h1>Student Attendance Dashboard</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {['All', 'Present', 'Absent'].map(type => (
          <button
            key={type}
            className={filter === type ? 'btn-active' : 'btn-filter'}
            onClick={() => setFilter(type)}
          >
            {type}
          </button>
        ))}

        <button className="btn-sort" onClick={handleToggleSort}>
          {isSorted ? '↩️ Original Order' : 'Sort by %'}
        </button>

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={showLowOnly}
            onChange={() => setShowLowOnly(!showLowOnly)}
          />
          Show &lt;75% Only
        </label>
      </div>

      {loading ? (
        <p>Fetching data from API...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Attendance %</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {displayList.map(student => (
              <tr
                key={student.id}
                className={selectedId === student.id ? 'selected-row' : ''}
                onClick={() => setSelectedId(student.id)}
              >
                <td>{student.name}</td>
                <td>{student.attendance}%</td>
                <td>
                  <span className={`badge ${student.attendance >= 75 ? 'high-attendance' : 'low-attendance'}`}>
                    {student.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {!loading && displayList.length === 0 && (
        <p>No students match your criteria.</p>
      )}
    </div>
  )
}

export default App