export function calculateResult(marks) {
  const total =
    Number(marks.math) +
    Number(marks.science) +
    Number(marks.english);

  const percentage = total / 3;

  let grade = "F";
  if (percentage >= 90) grade = "A";
  else if (percentage >= 75) grade = "B";
  else if (percentage >= 50) grade = "C";

  return {
    total,
    percentage: percentage.toFixed(2),
    grade,
  };
}