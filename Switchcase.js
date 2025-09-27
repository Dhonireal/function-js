function calculator(a, b, operator) {
    switch (operator) {
        case "+":
         return a + b;
        case "-":
         return a - b;
        case "*":
          return a * b;
        case "/":
            if (b ===0)  {
                return "Error:  Divisoio by zero not allowed!";
            } 
            return a / b;
            default: 
            return "Invalid operator";

            
    }
}

console.log(calculator(10, 5, "+"));