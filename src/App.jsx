// import { useState } from 'react';
// import './App.css';
// import Header from './components/header';
// import Sidebar from "./components/Sidebar";
// import StudentList from './components/Studentlist';
// import Footer from './components/footer';

// const students = [
//   { id: 1, name: 'Varun Awasthi', age: 20, course: 'Computer Science', grade: 'A+', attendance: '96%' },
//   { id: 2, name: 'Tushar Sharma', age: 21, course: 'Mathematics', grade: 'B+', attendance: '91%' },
//   { id: 3, name: 'Aashna Goyal', age: 19, course: 'Physics', grade: 'B+', attendance: '88%' },
//   { id: 4, name: 'Arjun Singh', age: 22, course: 'English Literature', grade: 'A', attendance: '94%' },
//   { id: 5, name: 'Meera Iyer', age: 20, course: 'Chemistry', grade: 'B', attendance: '90%' },
// ];

// function App() {
//   const [activeSection, setActiveSection] = useState('Students');
//   const [showStudents, setShowStudents] = useState(true);

//   const isStudentsSection = activeSection === 'Students';

//   return (
//     <div className="dashboard">
//       <Header
//         schoolName="Chandigarh University"
//         userName="Varun Awasthi"
//         showStudents={showStudents}
//         onToggleStudents={() => setShowStudents((visible) => !visible)}
//       />

//       <div className="dashboard__body">
//         <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />

//         <main className="dashboard__content">
//           {isStudentsSection ? (
//             <>
//               <section className="page-intro" aria-labelledby="students-heading">
//                 <div>
//                   <p className="eyebrow">Academic dashboard</p>
//                   <h1 id="students-heading">Student directory</h1>
//                   <p>CULMS ORIGINAL</p>
//                 </div>
//                 <span className="student-count">{students.length} enrolled</span>
//               </section>

//               {showStudents ? (
//                 <StudentList students={students} />
//               ) : (
//                 <section className="empty-state" aria-live="polite">
//                   <h2>Student list is hidden</h2>
//                   <p>Use the button in the header to show the directory again.</p>
//                 </section>
//               )}
//             </>
//           ) : (
//             <section className="empty-state">
//               <h1>{activeSection}</h1>
//               <p>This section is ready for its academic data.</p>
//             </section>
//           )}
//         </main>
//       </div>

//       <Footer schoolName="CHANDIGARH UNIVERSITY" />
//     </div>
//   );
// }

// export default App;

// import Counter from "./components/Counter";
// import "./App.css";

// function App() {
//   return (
//     <div className="App">
//       <h1>React Counter Application</h1>
//       <Counter />
//     </div>
//   );
// }

// export default App;









import Grandfather from "./components/Grandfather";

function App() {
  return (
    <div>
      <Grandfather />
    </div>
  );
}

export default App;