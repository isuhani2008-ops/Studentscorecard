import { useState } from "react";
import { calculateResult } from "../utils/gradeUtils";

export default function ScoreForm({ addStudent }) {
  const [name, setName] = useState("");
  const [marks, setMarks] = useState({
    math: "",
    science: "",
    english: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = calculateResult(marks);

    addStudent({
      name,
      ...marks,
      ...result,
    });

    setName("");
    setMarks({ math: "", science: "", english: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Math"
        value={marks.math}
        onChange={(e) =>
          setMarks({ ...marks, math: e.target.value })
        }
        required
      />

      <input
        type="number"
        placeholder="Science"
        value={marks.science}
        onChange={(e) =>
          setMarks({ ...marks, science: e.target.value })
        }
        required
      />

      <input
        type="number"
        placeholder="English"
        value={marks.english}
        onChange={(e) =>
          setMarks({ ...marks, english: e.target.value })
        }
        required
      />

      <button type="submit">Add Student</button>
    </form>
  );
}