function Pass({ name, marks, grade }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>Marks: {marks}</p>
      <p>Grade: {grade}</p>
      <p>Status: Passed</p>
    </div>
  );
}

export default Pass;