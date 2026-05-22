import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App() {

  const [emps, setEmps] = useState([]);

  const [form, setForm] = useState({
    id: '',
    name: '',
    department: ''
  });

  const [editingId, setEditingId] = useState(null);

  const [searchId, setSearchId] = useState('');

  const [foundEmp, setFoundEmp] = useState(null);

  const baseURL = "http://localhost:8080/api/employees";

  // Load Employees
  const loadEmps = async () => {

    try {

      const res = await axios.get(baseURL);

      setEmps(res.data);

    } catch (error) {

      console.log(error);

      alert("Backend not running or CORS issue");

    }

  };

  // Add / Update Employee
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      if (editingId) {

        await axios.put(
          `${baseURL}/${editingId}`,
          form
        );

        setEditingId(null);

      } else {

        await axios.post(
          baseURL,
          form
        );

      }

      setForm({
        id: '',
        name: '',
        department: ''
      });

      loadEmps();

    } catch (error) {

      console.log(error);

      alert("Operation Failed");

    }

  };

  // Edit Employee
  const handleEdit = (emp) => {

    setForm({
      id: emp.id,
      name: emp.name,
      department: emp.department
    });

    setEditingId(emp.id);

  };

  // Delete Employee
  const handleDelete = async (id) => {

    try {

      await axios.delete(`${baseURL}/${id}`);

      loadEmps();

    } catch (error) {

      console.log(error);

      alert("Delete Failed");

    }

  };

  // Search Employee
  const handleSearch = async () => {

    try {

      const res = await axios.get(
        `${baseURL}/${searchId}`
      );

      setFoundEmp(res.data);

    } catch (error) {

      setFoundEmp(null);

      alert("Employee Not Found");

    }

  };

  useEffect(() => {

    loadEmps();

  }, []);

return (

  <div style={pageStyle}>

    {/* Floating Badge */}
    <div style={trainingBadge}>

      <div style={badgeDot}></div>

      <div>

        <div style={badgeTitle}>
          CDAC Training
        </div>

        <div style={badgeSubtitle}>
          Employee Management Portal
        </div>

      </div>

    </div>

    {/* LEFT SIDE PANEL */}
    <div style={sidePanel}>

      <h2 style={dashboardTitle}>
        Dashboard
      </h2>

      <div style={statCardSide}>

        <h3>Total Employees</h3>

        <p style={statNumber}>
          {emps.length}
        </p>

      </div>

      <div style={statCardSide}>

        <h3>Departments</h3>

        <p style={statNumber}>
          {
            [...new Set(
              emps.map(emp => emp.department)
            )].length
          }
        </p>

      </div>

    </div>

    {/* MAIN CONTENT */}
    <div style={mainContent}>

      {/* Header */}
      <div style={navbarStyle}>

        <h1 style={mainHeading}>
          Employee Management Portal
        </h1>

        <p style={subHeading}>
          Manage employee records efficiently
        </p>

      </div>

      {/* TWO CARDS ROW */}
      <div style={topCardsContainer}>

        {/* Add / Update Employee */}
        <div style={cardHalf}>

          <h2 style={sectionTitle}>
            {
              editingId
                ? "Update Employee"
                : "Add Employee"
            }
          </h2>

          <form
            onSubmit={handleSubmit}
            style={formColumn}
          >

            <input
              type="text"
              placeholder="Enter Employee Name"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value
                })
              }
              required
              style={inputStyle}
            />

            <input
              type="text"
              placeholder="Enter Department"
              value={form.department}
              onChange={(e) =>
                setForm({
                  ...form,
                  department: e.target.value
                })
              }
              required
              style={inputStyle}
            />

            <button
              type="submit"
              style={primaryButton}
            >
              {
                editingId
                  ? "Update"
                  : "Add Employee"
              }
            </button>

          </form>

        </div>

        {/* Search Employee */}
        <div style={cardHalf}>

          <h2 style={sectionTitle}>
            Search Employee
          </h2>

          <div style={formColumn}>

            <input
              type="number"
              placeholder="Enter Employee ID"
              value={searchId}
              onChange={(e) =>
                setSearchId(e.target.value)
              }
              style={inputStyle}
            />

            <button
              onClick={handleSearch}
              style={searchButton}
            >
              Search
            </button>

          </div>

          {
            foundEmp && (

              <div style={searchResult}>

                <h3>
                  {foundEmp.name}
                </h3>

                <p>
                  <strong>ID:</strong>
                  {" "}
                  {foundEmp.id}
                </p>

                <p>
                  <strong>Department:</strong>
                  {" "}
                  {foundEmp.department}
                </p>

              </div>

            )
          }

        </div>

      </div>

      {/* Employee Table */}
      <div style={cardStyle}>

        <h2 style={sectionTitle}>
          Employee Records
        </h2>

        <div style={{ overflowX: "auto" }}>

          <table style={tableStyle}>

            <thead>

              <tr>

                <th style={thStyle}>ID</th>

                <th style={thStyle}>Name</th>

                <th style={thStyle}>
                  Department
                </th>

                <th style={thStyle}>
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {
                emps.map((emp, index) => (

                  <tr
                    key={emp.id}
                    style={{
                      background:
                        index % 2 === 0
                          ? "#f8fafc"
                          : "#ffffff"
                    }}
                  >

                    <td style={tdStyle}>
                      {emp.id}
                    </td>

                    <td style={tdStyle}>
                      {emp.name}
                    </td>

                    <td style={tdStyle}>
                      {emp.department}
                    </td>

                    <td style={tdStyle}>

                      <button
                        onClick={() =>
                          handleEdit(emp)
                        }
                        style={editButton}
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(emp.id)
                        }
                        style={deleteButton}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))
              }

            </tbody>

          </table>

        </div>

      </div>

    </div>

  </div>

);

}

/* =========================
   STYLES
========================= */
const sidePanel = {
  width: "260px",
  background: "#0f172a",
  padding: "30px 20px",
  color: "white",
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  boxShadow: "4px 0 12px rgba(0,0,0,0.08)"
};

const dashboardTitle = {
  margin: 0,
  marginBottom: "10px",
  fontSize: "28px",
  color: "#60a5fa"
};

const statCardSide = {
  background: "rgba(255,255,255,0.08)",
  padding: "22px",
  borderRadius: "18px",
  backdropFilter: "blur(8px)"
};

const topCardsContainer = {
  display: "flex",
  gap: "25px",
  marginBottom: "25px",
  flexWrap: "wrap"
};

const cardHalf = {
  flex: "1",
  minWidth: "320px",
  background: "rgba(255,255,255,0.9)",
  backdropFilter: "blur(10px)",
  borderRadius: "18px",
  padding: "25px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.06)"
};

const formColumn = {
  display: "flex",
  flexDirection: "column",
  gap: "15px"
};

const pageStyle = {
  display: "flex",
  minHeight: "100vh",
  background: "#e2e8f0",
  fontFamily: "Segoe UI, sans-serif"
};

const trainingBadge = {
  position: "fixed",
  top: "20px",
  right: "25px",
  display: "flex",
  alignItems: "center",
  gap: "12px",
  padding: "14px 18px",
  background: "rgba(255,255,255,0.85)",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(255,255,255,0.4)",
  borderRadius: "18px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
  zIndex: "999"
};

const badgeDot = {
  width: "14px",
  height: "14px",
  borderRadius: "50%",
  background: "#2563eb",
  boxShadow: "0 0 12px #2563eb"
};

const badgeTitle = {
  fontSize: "16px",
  fontWeight: "700",
  color: "#1e293b",
  letterSpacing: "0.5px"
};

const badgeSubtitle = {
  fontSize: "12px",
  color: "#64748b",
  marginTop: "2px"
};

const sidebarStyle = {
  width: "240px",
  background: "#111827",
  color: "white",
  padding: "30px 20px",
  display: "flex",
  flexDirection: "column",
  gap: "18px",
  boxShadow: "4px 0 15px rgba(0,0,0,0.08)"
};

const logoStyle = {
  marginBottom: "30px",
  fontSize: "28px",
  color: "#60a5fa"
};

const menuItem = {
  padding: "14px",
  borderRadius: "10px",
  cursor: "pointer",
  background: "rgba(255,255,255,0.05)",
  transition: "0.3s"
};

const mainContent = {
  flex: 1,
  padding: "35px"
};

const navbarStyle = {
  marginBottom: "25px"
};

const mainHeading = {
  margin: 0,
  color: "#1e293b",
  fontSize: "34px"
};

const subHeading = {
  marginTop: "5px",
  color: "#64748b"
};

const statsContainer = {
  display: "flex",
  gap: "20px",
  marginBottom: "25px",
  flexWrap: "wrap"
};

const statCard = {
  flex: "1",
  minWidth: "220px",
  background: "white",
  padding: "22px",
  borderRadius: "16px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.06)"
};

const statNumber = {
  fontSize: "34px",
  fontWeight: "bold",
  color: "#2563eb"
};

const cardStyle = {
  background: "rgba(255,255,255,0.9)",
  borderRadius: "20px",
  padding: "25px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.06)"
};
const sectionTitle = {
  marginBottom: "20px",
  color: "#1e293b"
};

const formStyle = {
  display: "flex",
  gap: "15px",
  flexWrap: "wrap"
};

const searchBox = {
  display: "flex",
  gap: "15px",
  flexWrap: "wrap",
  marginBottom: "15px"
};

const inputStyle = {
  padding: "14px",
  borderRadius: "12px",
  border: "1px solid #cbd5e1",
  background: "#f8fafc",
  fontSize: "15px",
  outline: "none"
};

const primaryButton = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "14px 22px",
  borderRadius: "12px",
  cursor: "pointer",
  fontWeight: "600"
};

const searchButton = {
  background: "#0f172a",
  color: "white",
  border: "none",
  padding: "14px 22px",
  borderRadius: "12px",
  cursor: "pointer"
};

const searchResult = {
  marginTop: "15px",
  background: "#dbeafe",
  padding: "18px",
  borderRadius: "12px"
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse"
};

const thStyle = {
  background: "#1e293b",
  color: "white",
  padding: "16px",
  textAlign: "left"
};

const tdStyle = {
  padding: "15px",
  borderBottom: "1px solid #e2e8f0"
};

const editButton = {
  background: "#f59e0b",
  color: "white",
  border: "none",
  padding: "9px 14px",
  borderRadius: "8px",
  marginRight: "10px",
  cursor: "pointer"
};

const deleteButton = {
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "9px 14px",
  borderRadius: "8px",
  cursor: "pointer"
};

export default App;