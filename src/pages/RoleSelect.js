function RoleSelect({ setRole, goToLogin }) {

  return (
    <div className="center">

      <h2>Select Role</h2>

      <button onClick={() => { setRole("admin"); goToLogin(); }}>
        Admin
      </button>

      <button onClick={() => { setRole("instructor"); goToLogin(); }}>
        Instructor
      </button>

      <button onClick={() => { setRole("student"); goToLogin(); }}>
        Student
      </button>

    </div>
  );
}

export default RoleSelect;