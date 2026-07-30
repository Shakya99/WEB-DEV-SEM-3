import StudentCard from "./StudentCard";

const App = () => {
  return (
    <div>
      <h1>Student Details</h1>

      <StudentCard
        name="Shakya Lokhande"
        rollNo="101"
        course="CSE (AI)"
      />

      <StudentCard
        name="ABC"
        rollNo="102"
        course="Computer Engineering"
      />

      <StudentCard
        name="XYZ"
        rollNo="103"
        course="Information Technology"
      />
    </div>
  );
};

export default App;