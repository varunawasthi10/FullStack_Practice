import StudentCard from './card';

export default function StudentList({ students }) {
  if (students.length === 0) {
    return <p className="empty-state">No students are enrolled yet.</p>;
  }

  return (
    <section className="student-list" aria-label="Enrolled students">
      {students.map((student) => (
        <StudentCard key={student.id} {...student} />
      ))}
    </section>
  );
}