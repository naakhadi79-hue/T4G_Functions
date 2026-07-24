function checkGender() {
  // Prompt user for gender
  const gender = prompt("Enter your gender: Male or Female");

  const output = document.getElementById("output");

  if (gender.toLowerCase() === "female") {
    output.textContent = "You are a girl! 👧🏽";
  } else if (gender.toLowerCase() === "male") {
    output.textContent = "You are a boy! 👦🏾";
  } else {
    output.textContent = "Invalid input. Please enter Male or Female.";
  }
}
