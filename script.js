// Task 1:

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

// Print employees
for (let emp of employees) {
    console.log(emp);

    if (emp.salary >= 50000) {
        console.log("Employee Eligible For Bonus");
    } else {
        console.log("Employee Not Eligible For Bonus");
    }
}




// Task 2: Student Result Portal


let marks = [90, 85, 80];

let total = marks.reduce((sum, mark) => sum + mark, 0);
let percentage = total / marks.length;

console.log("Total:", total);
console.log("Percentage:", percentage);

if (percentage >= 90) {
    console.log("Grade: A+");
} else if (percentage >= 80) {
    console.log("Grade: A");
} else if (percentage >= 70) {
    console.log("Grade: B");
} else if (percentage >= 60) {
    console.log("Grade: C");
} else {
    console.log("Fail");
}


// Task 3: E-Commerce Cart


let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 1000 },
    { name: "Keyboard", price: 2000 }
];

function calculateBill(items) {
    let total = 0;

    for (let item of items) {
        total += item.price;
    }

    if (total > 5000) {
        let discount = total * 0.10;
        total -= discount;
        console.log("10% Discount Applied");
    }

    return total;
}

console.log("Final Bill:", calculateBill(products));

// Task 4: Login Authentication

let username = "admin";
let password = "12345";

let enteredUsername = "admin";
let enteredPassword = "12345";

let result =
    (username === enteredUsername &&
        password === enteredPassword)
        ? "Login Success"
        : "Invalid Credentials";

console.log(result);

// Task 5: Traffic Signal System

let signal = "Red";

switch (signal) {
    case "Red":
        console.log("Stop");
        break;

    case "Yellow":
        console.log("Ready");
        break;

    case "Green":
        console.log("Go");
        break;

    default:
        console.log("Invalid Signal");
}


// Task 6: ATM Withdrawal System


let balance = 10000;
let withdraw = 4000;

if (withdraw <= balance) {
    balance -= withdraw;
    console.log("Withdrawal Successful");
    console.log("Remaining Balance:", balance);
} else {
    console.log("Insufficient Balance");
}


// Task 7: Online Food Order (Callback Function)


function prepareFood(callback) {
    console.log("Food Preparing");
    callback();
}

function deliverFood() {
    console.log("Food Delivered");
}

console.log("Order Received");
prepareFood(deliverFood);


// // Task 8: Cashback Generator (Generator Function)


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
// Task 9: Hospital Patient Check
let age = 25;
let weight = 60;

if (age > 18) {
    if (weight > 50) {
        console.log("Eligible For Treatment");
    } else {
        console.log("Not Eligible");
    }
} else {
    console.log("Not Eligible");
}
// Task 10: Final Real-Time Project – Mini Employee Portal
let employeesPortal = [
    { id: 101, name: "Naveen", salary: 30000 },
    { id: 102, name: "John", salary: 60000 }
];

// Add Employee
function addEmployee(id, name, salary) {
    employees.push({ id, name, salary });
}

// View Employees
function viewEmployees() {
    console.log(employees);
}

// Calculate Bonus
function calculateBonus() {
    employees.forEach(emp => {
        if (emp.salary >= 50000) {
            console.log(emp.name + " Eligible For Bonus");
        } else {
            console.log(emp.name + " Not Eligible For Bonus");
        }
    });
}

// Search Employee By ID
function searchEmployee(id) {
    let emp = employees.find(e => e.id === id);
    console.log(emp ? emp : "Employee Not Found");
}

// Delete Employee
function deleteEmployee(id) {
    employees = employees.filter(e => e.id !== id);
}

// Total Employees Count
function totalEmployees() {
    console.log("Total Employees:", employees.length);
}

// Testing
addEmployee(103, "David", 45000);
viewEmployees();
calculateBonus();
searchEmployee(102);
deleteEmployee(101);
totalEmployees();