import logo from './logo.svg';
import './App.css';

import { useEffect, useState } from 'react';

function App() {

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const [people, setPeople] = useState([]);

  const [refresh, setRefresh] = useState(false);


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) return;
    console.log(firstName + " : " + lastName)

       try {
         const formData = new FormData();
          formData.append("first_name", firstName);
          formData.append("last_name", lastName);

        const res = await fetch("http://127.0.0.1:8000/create-name", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) {
          throw new Error("Network response was not ok");
        }

        const result = await res.json();
        console.log("Server response:", result);
        setRefresh((prev) => !prev);
        setFirstName("");
        setLastName("");
      } catch (err) {
        console.error("Error:", err);
      }
  };

  
    const fetchPeople = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/names");
        if (!res.ok) throw new Error("Network response was not ok");
        const result = await res.json();
        console.log("API Response:", result);

        if (result.success) {
          setPeople(result.data); // 👈 store the array in state
        } else {
          console.error("API Error:", result.message);
        }
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };

    // Fetch once on mount
    useEffect(() => {
      fetchPeople();
    }, [refresh]);

  return (
    <div className="App">
        <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      {/* Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <div style={{ marginBottom: "10px" }}>
          <label style={{ marginRight: "10px" }}>First Name</label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            style={{ padding: "5px" }}
          />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label style={{ marginRight: "10px" }}>Last Name</label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            style={{ padding: "5px" }}
          />
        </div>
        <button type="submit" style={{ padding: "5px 10px" }}>
          Submit
        </button>
      </form>

      {/* Table */}
      <table
        style={{
          borderCollapse: "collapse",
          width: "300px",
          textAlign: "left",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#ddd" }}>
            <th style={{ padding: "8px" }}>First Name</th>
            <th style={{ padding: "8px" }}>Last Name</th>
          </tr>
        </thead>
        <tbody>
          {people.map((p, index) => (
            <tr key={index}>
              <td style={{ padding: "8px" }}>{p.first_name}</td>
              <td style={{ padding: "8px" }}>{p.last_name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
  );
}

export default App;
