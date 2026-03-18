import { courses } from "../data/courses";
import CourseCard from "../components/CourseCard";

function AdminDashboard(){

  return(
    <div>

      <h2>Available Courses</h2>

      <div className="card-container">
        {courses.map(c => (
          <CourseCard key={c.id} course={c}/>
        ))}
      </div>

      <h2>Students Enrollment</h2>

      {courses.map(c => (
        <div key={c.id}>
          <b>{c.title}</b> → {c.students.join(", ")}
        </div>
      ))}

    </div>
  )

}

export default AdminDashboard;