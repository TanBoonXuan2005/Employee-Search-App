import { useState, useEffect } from "react";  

async function fetchEmployees({searchTerm}) {
  const response = await fetch(`https://employees-three.vercel.app/employees/search/${searchTerm}`);
  if (!response.ok) {
    return [];
  }
  const data = await response.json();
  return data;
}

function EmployeeList({ employees }) {
  return (
    <ul>
      {employees.map(employee => {
        const name = employee.name;
        const department = employee.department;
        return (
          <li key={employee.id}>
            {name} — {department}
          </li>
        );
      })}
    </ul>
  );
}

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (searchTerm) {
      fetchEmployees({searchTerm})
      .then(data => setResults(data))
      .catch(error => {
        console.error(error)
        setResults([]);});
    }
  }, [searchTerm]);

  function handleInputChange(event) {
    setSearchTerm(event.target.value);
  }

  return (
    <div>
      <h1>🔎 Employee Search</h1>
      <input 
        type="text" 
        placeholder="Type a name..."
        value={searchTerm} 
        onChange={handleInputChange}
      />
      { results && results.length > 0 &&
        <EmployeeList employees={results} />
      }

      { searchTerm && results.length === 0 &&
        <p>No employees found</p>
      }
    </div>
  );
}