const englishInput = document.querySelector("#english");
const mathsInput = document.querySelector("#maths");
const computerInput = document.querySelector("#computer");
const chemistryInput = document.querySelector("#chemistry");
const physicsInput = document.querySelector("#physics");

const obtainedMarks = document.querySelector("#obtained");
const obtainedPercentage = document.querySelector("#percentage");
const obtainedGrade = document.querySelector("#grade");

function marksheet(event) {
  event.preventDefault();

  const englishMarks = Number(englishInput.value);
  const mathsMarks = Number(mathsInput.value);
  const computerMarks = Number(computerInput.value);
  const chemistryMarks = Number(chemistryInput.value);
  const physicsMarks = Number(physicsInput.value);

  const totalMarks =
    englishMarks + mathsMarks + computerMarks + chemistryMarks + physicsMarks;

  obtainedMarks.innerHTML = totalMarks;

  const totalPercentage = (totalMarks / 500) * 100;

  obtainedPercentage.innerHTML = totalPercentage.toFixed(2) + "%";

  if (totalPercentage >= 90 && totalPercentage <= 100) {
    obtainedGrade.innerHTML = "A+";
  } else if (totalPercentage >= 80) {
    obtainedGrade.innerHTML = "A";
  } else if (totalPercentage >= 70) {
    obtainedGrade.innerHTML = "B";
  } else if (totalPercentage >= 60) {
    obtainedGrade.innerHTML = "C";
  } else if (totalPercentage >= 50) {
    obtainedGrade.innerHTML = "D";
  } else {
    obtainedGrade.innerHTML = "Fail";
  }
}
