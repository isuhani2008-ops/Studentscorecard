import { useState } from "react";
import ScoreForm from "./components/ScoreForm";
import ScoreTable from "./components/ScoreTable";

export default function App() {
  const [students, setStudents] = useState([
    {
      name: "Aarav Sharma",
      math: 95,
      science: 88,
      english: 92,
      total: 275,
      percentage: "91.67",
      grade: "A",
    },
    {
      name: "Priya Verma",
      math: 78,
      science: 82,
      english: 74,
      total: 234,
      percentage: "78.00",
      grade: "B",
    },
    {
      name: "Rohan Gupta",
      math: 60,
      science: 55,
      english: 65,
      total: 180,
      percentage: "60.00",
      grade: "C",
    },
    {
      name: "Sneha Kapoor",
      math: 45,
      science: 50,
      english: 40,
      total: 135,
      percentage: "45.00",
      grade: "F",
    },
  ]);

  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  return (
    <div className="container">
      <h1>📊 Student Scorecard</h1>

      <ScoreForm addStudent={addStudent} />
      <ScoreTable students={students} />
    </div>
  );
}
