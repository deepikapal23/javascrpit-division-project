// Async arrow function that returns a Promise.
const divideNumbers = async (num1, num2) => {
  return new Promise((resolve, reject) => {
    if (num2 === 0) {
      reject("Error: Division by zero is not allowed.");
    } else {
      resolve(num1 / num2);
    }
  });
};

// Read values from the HTML page and display the result.
const divideBtn = document.getElementById("divideBtn");
const resultBox = document.getElementById("result");

divideBtn.addEventListener("click", async () => {
  const first = document.getElementById("num1").value;
  const second = document.getElementById("num2").value;

  if (first.trim() === "" || second.trim() === "") {
    resultBox.textContent = "Please enter both numbers.";
    resultBox.className = "result error";
    return;
  }

  const num1 = Number(first);
  const num2 = Number(second);

  try {
    const result = await divideNumbers(num1, num2);
    resultBox.textContent = `Result: ${num1} ÷ ${num2} = ${result}`;
    resultBox.className = "result success";
  } catch (error) {
    resultBox.textContent = error;
    resultBox.className = "result error";
  }
});

// Run at least five dummy test cases.
const testCases = [
  { a: 10, b: 2 },
  { a: 15, b: 3 },
  { a: 7, b: 2 },
  { a: 20, b: 0 },
  { a: -12, b: 4 }
];

const runTestsBtn = document.getElementById("runTestsBtn");
const testResults = document.getElementById("testResults");

runTestsBtn.addEventListener("click", async () => {
  testResults.innerHTML = "";

  for (const test of testCases) {
    const item = document.createElement("li");

    try {
      const answer = await divideNumbers(test.a, test.b);
      item.textContent = `${test.a} ÷ ${test.b} = ${answer} (Success)`;
    } catch (error) {
      item.textContent = `${test.a} ÷ ${test.b}: ${error}`;
    }

    testResults.appendChild(item);
  }
});
