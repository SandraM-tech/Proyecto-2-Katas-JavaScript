//Ejercicio 6.1
const totalScore = exams.reduce((acc, exam) => {
  return acc + exam.score;
}, 0);

console.log(totalScore);

//EJercicio 6.2
const approvedTotal = exams.reduce((acc, exam) => {

  if (exam.score >= 5) {
    return acc + exam.score;
  }

  return acc;
}, 0);

console.log(approvedTotal);

//Ejercicio 6.3
const totalScore = exams.reduce((acc, exam) => {
  return acc + exam.score;
}, 0);

const average = totalScore / exams.length;

console.log(average);