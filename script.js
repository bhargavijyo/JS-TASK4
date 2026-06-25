// TASK 1 : EMPLOYEE MANAGEMENT SYSTEM
let employees = [
    {
        name: "Naveen",
        id: 101,
        salary: 30000
    },
    {
        name: "John",
        id: 102,
        salary: 60000
    }
];

for (let emp of employees) {

    console.log("Name :", emp.name);
    console.log("ID :", emp.id);
    console.log("Salary :", emp.salary);

    if (emp.salary > 50000) {
        console.log("Employee Eligible For Bonus");
    }
    else {
        console.log("Employee Not Eligible For Bonus");
    }
}


// TASK 2 : STUDENT RESULT PORTAL
let studentName = prompt("Enter Student Name");
let m1 = Number(prompt("Enter Marks for Subject 1"));
let m2 = Number(prompt("Enter Marks for Subject 2"));
let m3 = Number(prompt("Enter Marks for Subject 3"));

let totalMarks = m1 + m2 + m3;
let percentage = totalMarks / 3;

console.log("Student Name :", studentName);
console.log("Total :", totalMarks);
console.log("Percentage :", percentage);

if (percentage >= 90) {
    console.log("Grade : A+");
}
else if (percentage >= 80) {
    console.log("Grade : A");
}
else if (percentage >= 70) {
    console.log("Grade : B");
}
else if (percentage >= 60) {
    console.log("Grade : C");
}
else {
    console.log("Fail");
}



// TASK 3 : E-COMMERCE CART
let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 1000 },
    { name: "Keyboard", price: 2000 }
];

function calculateBill() {
    let total = 0;
    for (let product of products) {
        total += product.price;
    }

    let finalAmount;

    if (total > 5000) {
        finalAmount = total - (total * 0.10);
    }
    else {
        finalAmount = total;
    }

    console.log("Total Bill :", total);
    console.log("Final Amount :", finalAmount);
}

calculateBill();



// TASK 4 : LOGIN AUTHENTICATION
let username = "admin";
let password = "12345";

let user = prompt("Enter Username");
let pass = prompt("Enter Password");

let result = (user === username && pass === password) ? "Login Success" : "Invalid Credentials";
console.log(result);



// TASK 5 : TRAFFIC SIGNAL SYSTEM
let signal = prompt("Enter Signal Color");

switch (signal.toLowerCase()) {

    case "red":
        console.log("Stop");
        break;

    case "yellow":
        console.log("Ready");
        break;

    case "green":
        console.log("Go");
        break;

    default:
        console.log("Invalid Signal");
}



// TASK 6 : ATM WITHDRAWAL SYSTEM
let balance = Number(prompt("Enter Account Balance"));
let withdraw = Number(prompt("Enter Withdrawal Amount"));

if (withdraw <= balance) {
    balance = balance - withdraw;

    console.log("Transaction Successful");
    console.log("Remaining Balance :", balance);
}
else {
    console.log("Insufficient Balance");
}



// TASK 7 : ONLINE FOOD ORDER
function orderPlaced(callback) {
    console.log("Order Received");
    callback();
}

function foodPreparing() {
    console.log("Food Preparing");
    console.log("Food Delivered");
}

orderPlaced(foodPreparing);



// TASK 8 : CASHBACK GENERATOR
function* cashbackGenerator() {
    yield "10% Cashback";
    yield "20% Cashback";
    yield "50% Cashback";
    yield "Better Luck Next Time";
}

let offer = cashbackGenerator();

console.log(offer.next().value);
console.log(offer.next().value);
console.log(offer.next().value);
console.log(offer.next().value);



// TASK 9 : HOSPITAL PATIENT CHECK
let age = Number(prompt("Enter Age"));
let weight = Number(prompt("Enter Weight"));

if (age > 18) {
    if (weight > 50) {
        console.log("Eligible For Treatment");
    }
    else {
        console.log("Not Eligible");
    }
}
else {
    console.log("Not Eligible");
}


// TASK 10 : MINI EMPLOYEE PORTAL
let employeeList = [
    {
        id: 101,
        name: "Naveen",
        salary: 30000
    },

    {
        id: 102,
        name: "John",
        salary: 60000
    }
];

// ADD EMPLOYEE
employeeList.push({
    id: 103,
    name: "Bhargavi",
    salary: 50000
});


// VIEW EMPLOYEES
console.log("All Employees");
for (let emp of employeeList) {
    console.log(`ID: ${emp.id}, Name: ${emp.name}, Salary: ${emp.salary}`);
}
// CALCULATE BONUS
for (let emp of employeeList) {
    if (emp.salary > 50000) {
        console.log(emp.name + " Eligible For Bonus");
    }
}
// SEARCH EMPLOYEE BY ID
let searchId = 102;
for (let emp of employeeList) {
    if (emp.id === searchId) {
        console.log("Employee Found");
        console.log(emp);
    }
}
// DELETE EMPLOYEE
employeeList.pop();
console.log("After Delete");
console.log(employeeList);
// TOTAL EMPLOYEES
console.log("Total Employees :", employeeList.length);