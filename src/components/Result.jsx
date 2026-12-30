import Pass from "./Pass";
import Fail from "./Fail";

function Result({ student }) {
  const { name, marks } = student;

  let grade;

  if (marks >= 90) {
    grade = "A";
  } else if (marks >= 80) {
    grade = "B";
  } else if (marks >= 70) {
    grade = "C";
  } else if (marks >= 60) {
    grade = "D";
  } else if (marks >= 50) {
    grade = "E";
  } else {
    grade = "F";
  }

  return (
    <>
      {marks >= 50 ? (
        <Pass name={name} marks={marks} grade={grade} />
      ) : (
        <Fail name={name} marks={marks} grade={grade} />
      )}

      <hr />
    </>
  );
}

export default Result;