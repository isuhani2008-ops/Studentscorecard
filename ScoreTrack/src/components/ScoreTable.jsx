export default function ScoreTable({ students }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Math</th>
          <th>Science</th>
          <th>English</th>
          <th>Total</th>
          <th>%</th>
          <th>Grade</th>
        </tr>
      </thead>

      <tbody>
        {students.length === 0 ? (
          <tr>
            <td colSpan="7">No Data Yet</td>
          </tr>
        ) : (
          students.map((s, i) => (
            <tr key={i}>
              <td>{s.name}</td>
              <td>{s.math}</td>
              <td>{s.science}</td>
              <td>{s.english}</td>
              <td>{s.total}</td>
              <td>{s.percentage}</td>
              <td>{s.grade}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}