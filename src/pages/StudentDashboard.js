import { courses } from "../data/courses";
import CourseCard from "../components/CourseCard";

const student = "stud1";

function StudentDashboard(){

  const enrolled = courses.filter(c => c.students.includes(student));
  const available = courses.filter(c => !c.students.includes(student));

  return(
    <div>

      <h2>Enrolled Courses</h2>

      {enrolled.map(c => (
        <div key={c.id}>
          <h3>{c.title}</h3>
          <p>Progress: {c.progress?.[student] || "Not Started"}</p>
        </div>
      ))}

      <h2>Available Courses</h2>

      <div className="card-container">
        {available.map(c => (
          <CourseCard key={c.id} course={c}/>
        ))}
      </div>

    </div>
  )

}

export default StudentDashboard;