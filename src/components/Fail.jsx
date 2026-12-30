function Fail({ name, marks, grade }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>Marks: {marks}</p>
      <p>Grade: {grade}</p>
      <p>Status: Failed</p>
    </div>
  );
}

export default Fail;