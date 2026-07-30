const StudentCard = ({ name, rollNo, course }) => {
  return (
    <div
      style={{
        border: "1px solid black",
        padding: "10px",
        margin: "10px",
        width: "200px",
      }}
    >
      <h2>{name}</h2>
      <p>Roll No: {rollNo}</p>
      <p>Course: {course}</p>
    </div>
  );
};

export default StudentCard;