const englishInput = document.querySelector("#english");
const mathsInput = document.querySelector("#maths");
const computerInput = document.querySelector("#computer");
const chemistryInput = document.querySelector("#chemistry");
const physicsInput = document.querySelector("#physics");

const obtainedMarks = document.querySelector("#obtained");

const obtainedPercentage = document.querySelector("#percentage");

const grade = document.querySelector("#grade");

function resultCard(event) {
  event.preventDefault();

  const englishMarks = Number(englishInput.value);
  const mathsMarks = Number(mathsInput.value);
  const computerMarks = Number(computerInput.value);
  const chemistryMarks = Number(chemistryInput.value);
  const physicsMarks = Number(physicsInput.value);

  const totalMarks =
    englishMarks + mathsMarks + computerMarks + chemistryMarks + physicsMarks;

  obtainedMarks.innerHTML = totalMarks;

  const totalPercentage = (totalMarks * 100) / 500;

  obtainedPercentage.innerHTML = totalPercentage + "%";

  if (totalPercentage >= 90) {
    grade.innerHTML = "A+";
  } else if (totalPercentage >= 80) {
    grade.innerHTML = "A";
  } else if (totalPercentage >= 70) {
    grade.innerHTML = "B";
  } else if (totalPercentage >= 60) {
    grade.innerHTML = "C";
  } else if (totalPercentage >= 50) {
    grade.innerHTML = "D";
  } else {
    grade.innerHTML = "Fail";
  }
}
