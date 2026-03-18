import { useState } from "react";
import RoleSelect from "./pages/RoleSelect";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import InstructorDashboard from "./pages/InstructorDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import "./App.css";

function App() {

  const [role,setRole] = useState("");
  const [page,setPage] = useState("role");

  return (

    <div>

      <h1 className="title">E-Learning Platform</h1>

      {page === "role" &&
        <RoleSelect setRole={setRole} goToLogin={()=>setPage("login")} />
      }

      {page === "login" &&
        <Login role={role} goToDashboard={()=>setPage("dashboard")} />
      }

      {page === "dashboard" && role==="admin" && <AdminDashboard/>}

      {page === "dashboard" && role==="instructor" && <InstructorDashboard/>}

      {page === "dashboard" && role==="student" && <StudentDashboard/>}

    </div>

  );
}

export default App;