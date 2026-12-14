PROMISE-BASED DIVISION - JAVASCRIPT ASSIGNMENT

Files included:
1. index.html  - Web page structure
2. style.css   - Page styling
3. script.js   - Async arrow function and Promise-based division
4. README.txt  - This instruction file

How to run:
1. Extract the ZIP folder.
2. Open the folder.
3. Double-click index.html, or right-click it and open it in a web browser.
4. Enter two numbers and click Divide.
5. Click Run all test cases to view the five sample tests.

Function:
divideNumbers is an async arrow function. It returns a Promise.
- If the second number is 0, the Promise is rejected with an error message.
- Otherwise, the Promise is resolved with the division result.

Sample test cases:
1. 10 / 2  = 5
2. 15 / 3  = 5
3. 7 / 2   = 3.5
4. 20 / 0  = Error: Division by zero is not allowed.
5. -12 / 4 = -3

Note:
The CSS file is linked in index.html using:
<link rel="stylesheet" href="style.css">

The JavaScript file is linked before the closing body tag using:
<script src="script.js"></script>
