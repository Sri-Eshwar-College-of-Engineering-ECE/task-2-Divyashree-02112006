import { courses } from "../data/courses";

function InstructorDashboard(){

  return(
    <div>

      <h2>Students & Progress</h2>

      {courses.map(course => (
        <div key={course.id}>

          <h3>{course.title}</h3>

          {course.students.map(student => (
            <p key={student}>
              {student} - {course.progress[student]}
            </p>
          ))}

          <p>Schedule: {course.schedule}</p>

        </div>
      ))}

    </div>
  )

}

export default InstructorDashboard;