function isEven(num) {
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

console.log(isEven(6));
console.log(isEven(7));

// Another

function isNumber(num1) {
    if( num1 > 0) {
        return "Positive";
    } else if ( num1 < 0) {
        return "Negative";
    } else {
        return "Zero";
    }
}
console.log(isNumber(5));
console.log(isNumber(-5));
console.log(isNumber(0));

function  adult(age) {
    if( age >= 18) {
        return "your are a adult now";
    } 
     else {
        return "your are now not a adult";
     }
}

console.log(adult(17));