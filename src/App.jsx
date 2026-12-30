import Result from "./components/Result";

function App() {
  const students = [
    { id: 1, name: "Ali", marks: 95 },
    { id: 2, name: "Ahmed", marks: 85 },
    { id: 3, name: "Sara", marks: 75 },
    { id: 4, name: "Usman", marks: 55 },
    { id: 5, name: "Ayesha", marks: 40 },
    { id: 6, name: "Hassan", marks: 30 }
  ];

  return (
    <div className="container">
      <h1>Students Results</h1>

      {students.map((student) => (
        <Result key={student.id} student={student} />
      ))}
    </div>
  );
}

export default App;