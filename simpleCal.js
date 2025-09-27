function calculator (a, b, op) {
    if (op === "+") return a + b;
    if (op === "-") return a - b;
    if (op === "*") return a * b;
    if (op === "%") return a % b;
    return "Invalid operator";
}

console.log(calculator(18, 4, "+"));
console.log(calculator(18, 4, "- "));

