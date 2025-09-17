function calculate(operation) {
  // 5.1 Retrieve and Parse Input Values
  const num1 = parseFloat(document.getElementById("number1").value);
  const num2 = parseFloat(document.getElementById("number2").value);
  let result;

  // 5.2 Check Validity of Input Values
  if (isNaN(num1) || isNaN(num2)) {
    result = "❌ Please enter valid numbers.";
  } else {
    // 5.3 Perform the Specified Operation
    switch (operation) {
      case 'add':
        result = `${num1} + ${num2} = ${num1 + num2}`;
        break;
      case 'subtract':
        result = `${num1} - ${num2} = ${num1 - num2}`;
        break;
      case 'multiply':
        result = `${num1} × ${num2} = ${num1 * num2}`;
        break;
      case 'divide':
        // 5.4 Handle Division by Zero
        if (num2 === 0) {
          result = "❌ Division by zero is not allowed.";
        } else {
          result = `${num1} ÷ ${num2} = ${num1 / num2}`;
        }
        break;
      default:
        result = "⚠️ Unknown operation.";
    }
  }

  // 5.5 Update the Result Display
  document.getElementById("result").innerText = result;
}
