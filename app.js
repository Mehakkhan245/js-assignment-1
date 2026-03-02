// CHAPTER 05
// Ans No :1
var num1 = 5;
var num2 = 3;
var sum = num1 + num2;
document.write(sum + "<br><br>")
// Ans No :2
var num1 = 10;
var num2 = 3;
var subtraction = num1 - num2;
document.write(subtraction  + "<br>")
var multiplication = num1 * num2;
document.write(multiplication  + "<br>")
var division = num1 / num2;
document.write(division  + "<br>")
var remainder = num1 % num2;
document.write(remainder  + "<br><br>")
// Ans No :3
var numbers;
document.write(numbers  + "<br>")
numbers= 5; 
document.write(numbers  + "<br>")
numbers++; 
document.write(numbers  + "<br>")
numbers = numbers + 7;
document.write(numbers  + "<br>")
numbers--;
document.write(numbers  + "<br>")
remainder = numbers % 3;
document.write(remainder  + "<br><br>");
// Ans No :4
var ticketPrice = 600;
document.write("Total cost for 5 tickets is: " + (ticketPrice * 5) + " PKR"  + "<br><br>");
// Ans No :5
var table = 5;
for (var i = 1; i <= 10; i++) {
    document.write(table + " x " + i + " = " + (table * i) + "<br>");
}
document.write("<br>")
// Ans No :6
var celsius = 25;
var fahrenheit = (celsius * 9/5) + 32;
document.write(celsius + "°C is " + fahrenheit + "°F"  + "<br>");
var fahrenheit = 70;
var celsius = (fahrenheit - 32) * 5/9;
document.write(fahrenheit + "°F is " + celsius + "°C"  + "<br><br>");
// Ans No :7
var priceItem1 = 650; 
var priceItem2 = 100;  
var quantityItem1 = 3; 
var quantityItem2 = 7; 
var shippingCharges = 100; 
var totalCost = (priceItem1 * quantityItem1) + (priceItem2 * quantityItem2) + shippingCharges;
document.write("Price of item 1 is " + priceItem1 + " PKR"  + "<br>");
document.write("Quantity of item 1 is " + quantityItem1  + "<br>" );
document.write("Price of item 2 is " + priceItem2 + " PKR"  + "<br>");
document.write("Quantity of item 2 is " + quantityItem2 + "<br>");
document.write("Shipping charges " + shippingCharges + " PKR" + "<br>");
document.write("Total cost of your order is " + totalCost + " PKR"  + "<br><br>");
// Ans No :8
 var totalMarks = 980;
var obtainedMarks = 804;
var percentage = (obtainedMarks / totalMarks) * 100;
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Obtained Marks: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage + "%"  + "<br><br>");
// Ans No :9
 var totalPKR = (10 * 104.80) + (25 * 28);
document.write("Total Currency in PKR: " + totalPKR  + "<br><br>");
// Ans No :10
var num = 4;
var result = ((num + 5) * 10) / 2;
document.write("Initial Number: " + num + "<br>");
document.write("Final Result: " + result  + "<br><br>");
// Ans No :11
var currentYear = 2016;
var birthYear = 1992;
var age = currentYear - birthYear;
document.write("Current Year: " + currentYear + "<br>");
document.write("Birth Year: " + birthYear + "<br>");
document.write("Youe Age is:" + age + "<br><br>");
// Ans No :12
var radius = 20;
var pi = 3.142;
var circumference = 2 * pi * radius;
var area = pi * radius * radius;
document.write("Radius of circle: " + radius + "<br>");
document.write("The circumference is " + circumference + "<br>");
document.write("The area is " + area + "<br><br>");
// Ans No :13
 var favoriteSnack = "chocolate chips";
var currentAge = 15;
var maxAge = 65;
var amountPerDay = 3;
var totalNeeded = (maxAge - currentAge) * 365 * amountPerDay;
document.write("Favorite Snack: " + favoriteSnack + "<br>");
document.write("Current Age: " + currentAge + "<br>");
document.write("Estimated Maximum Age: " + maxAge + "<br>");
document.write("Amount of snacks per day: " + amountPerDay + "<br>");
document.write("You will need " + totalNeeded + " " + favoriteSnack + 
                   " to last you until the ripe old age of " + maxAge + "<br><br>" );
//    Home (PDF)
// CHAPER NO :06
// Ans No :1
var x = 5
x++; 
++x;  
// Ans No :2
var x=5
x--;
--x; 
// Ans No :3
var y = 50;
var x = 50;
var result = x++;  
console.log(result); 
console.log(x);      
// Ans No :4
var y = 50;
var z = --y;
console.log(z);
// Ans No :5 
var num = 10;
var newNum = num--; 
console.log(newNum); 
console.log(num);   
// Ans No :6
var a = 5;
var b = a++; 
console.log(a);
console.log(b);
// Ans No :7
var num = 7;
num++;  
alert(num);    
// CHAPTER NO :07
// Ans No :1
var calculatedNum = 2 + (2 * 6);
console.log(calculatedNum);
// Ans No :2
var calculatedNum = (2 + 2) * 6;
console.log(calculatedNum);
// Ans No :3
var calculatedNum = (2 + 2) * (4 + 2);
console.log(calculatedNum);
// Ans No :4
var calculatedNum = ((2 + 2) * 4) + 2;
console.log(calculatedNum);
// Ans No :5
var cost = (2 + 2) * (4 + 10);
console.log(cost);
// Ans No :6
var units = 2 + (2 * 4) + 10;
console.log(units);
// Ans No :7
var pressure = (4 / 2) + 4;
console.log(pressure);
// CHAPTER NO: 08
// Ans No: 1
var num = "2" + "2";
// Ans No: 2
var message = "Hello," + "Dolly";
// Ans No: 3
alert("33" + 3);
// Ans No: 4
alert("Pakistan " + "Zindabad");
// Ans No: 5
var result = "Age: " + 18;
// Ans No: 6
var firstName = "Mehak";
var lastName = "Khan";
var fullName = firstName + " " + lastName;
// CHAPTER NO: 09
// Ans No: 1
var firstName = prompt("Enter first name");
// Ans No: 2
var country = prompt("Country?", "China");
// Ans No: 3
var yourName = prompt("Enter Your Name");
// Ans No: 4
var city = prompt("Enter your city", "Karachi");
// Ans No: 5
 var message = "Enter your age";
var defaultValue = "18";
var userAge = prompt(message, defaultValue);
// Ans No: 6
var answer = prompt("What is your favorite color?", "Blue");
alert(answer);
// CHAPTER NO: 06
// Ans No: 1
var a = 10;
document.write("Result:<br>");
document.write("the value of a is: " + a + "<br>");
document.write("--------------------------<br>");
document.write("the value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br>");
document.write("the value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br>");
document.write("the value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br>");
document.write("the value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a + "<br>");
// Ans No: 2
var a = 2, b = 1;
var result = --a - --b + ++b + b--;
document.write("a is " + a + "<br>");
document.write("b is " + b + "<br>");
document.write("Result is " + result +"<br>");
// Ans No: 3
var userName = prompt("Enter your name:");
document.write("Hello " + userName + "! Welcome 😊");
// Ans No: 5
var number = prompt("Enter a number for multiplication table:", 5);
if (number === "" || number === null) {
    number = 5;
}
document.write("<h3>Multiplication Table of " + number + "</h3>");
for (var i = 1; i <= 10; i++) {
    document.write(number + " x " + i + " = " + (number * i) + "<br>");
}
// Ans No: 6
var sub1 = "English";
var sub2 = "Math";
var sub3 = "Urdu";
var totalPerSub = 100;
var marks1 = 54;
var marks2 = 54;
var marks3 = 48;
var totalMarks = totalPerSub * 3;
var obtainedTotal = marks1 + marks2 + marks3;
var per1 = (marks1 / totalPerSub) * 100;
var per2 = (marks2 / totalPerSub) * 100;
var per3 = (marks3 / totalPerSub) * 100;
var totalPer = (obtainedTotal / totalMarks) * 100;
document.write("<table border='1'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
document.write("<tr><td>" + sub1 + "</td><td>" + totalPerSub + "</td><td>" + marks1 + "</td><td>" + per1 + "%</td></tr>");
document.write("<tr><td>" + sub2 + "</td><td>" + totalPerSub + "</td><td>" + marks2 + "</td><td>" + per2 + "%</td></tr>");
document.write("<tr><td>" + sub3 + "</td><td>" + totalPerSub + "</td><td>" + marks3 + "</td><td>" + per3 + "%</td></tr>");
document.write("<tr><th>Total</th><th>" + totalMarks + "</th><th>" + obtainedTotal + "</th><th>" + totalPer + "%</th></tr>");
// CHAPTER NO 9 & 10
// Ans No: 1
var city = prompt("Enter your city name:");
if (city === "Karachi") {
    document.write("Welcome to city of lights");
} else {
    document.write("Welcome to " + city);
}
// Ans No: 2
var gender = prompt("Enter your gender (male/female):");
gender = gender.toLowerCase();
if (gender === "male") {
    document.write("Good Morning Sir.");
} 
else if (gender === "female") {
    document.write("Good Morning Ma’am.");
} 
else {
    document.write("Good Morning!");
}
// Ans No: 3
var color = prompt("Enter traffic signal color (Red/Yellow/Green):");
color = color.toLowerCase();
if (color === "red") {
    document.write("Must Stop");
}
else if (color === "yellow") {
    document.write("Ready to move");
}
else if (color === "green") {
    document.write("Move now");
}
else {
    document.write("Invalid color entered");
}
// Ans No: 4
var fuel = prompt("Enter remaining fuel in litres:");
fuel = parseFloat(fuel);
if (fuel < 0.25) {
    document.write("Please refill the fuel in your car");
} 
else {
    document.write("Fuel level is sufficient");
}
// Ans No: 5
var a = 4;
if (++a === 5){
alert("given condition for variable a is true");
}
var b = 82;
if (b++ === 83){
alert("given condition for variable b is true");
}
var c = 12;
if (c++ === 13){
alert("condition 1 is true");
}
if (c === 13){
alert("condition 2 is true");
}
if (++c < 14){
alert("condition 3 is true");
}
if(c === 14){
alert("condition 4 is true");
}
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost){
alert("The cost equals");
}
if (true){
alert("True");
}
if (false){
alert("False");
}
if("car" < "cat"){
alert("car is smaller than cat");
}
// Ans No: 6
var marks1 = +prompt("Enter marks of first subject:");
var marks2 = +prompt("Enter marks of second subject:");
var marks3 = +prompt("Enter marks of third subject:");
var totalMarks = +prompt("Enter total marks:");
var obtained = marks1 + marks2 + marks3;
var percentage = (obtained / totalMarks) * 100;
var grade, remarks;
if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
}
else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
}
else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
}
else {
    grade = "Fail";
    remarks = "Sorry";
}
document.write("<h1>Marks Sheet</h1><br>");
document.write("Total marks : " + totalMarks + "<br>");
document.write("Marks obtained : " + obtained + "<br>");
document.write("Percentage : " + percentage.toFixed(0) + "%<br>");
document.write("Grade : " + grade + "<br>");
document.write("Remarks : " + remarks);
// Ans No: 7
var secretNumber = 7;  
var guess = +prompt("Guess the secret number (1 to 10):");
if (guess === secretNumber) {
    document.write("Bingo! Correct answer");
}
else if (guess + 1 === secretNumber) {
    document.write("Close enough to the correct answer");
}
else {
    document.write("Try again!");
}
// Ans No: 8
var number = +prompt("Enter a number:");
if (number % 3 === 0) {
    document.write("The number is divisible by 3.");
} 
else {
    document.write("The number is NOT divisible by 3.");
}
// Ans No: 9
var number = +prompt("Enter a number:");
if (number % 2 === 0) {
    document.write("The number is Even.");
} 
else {
    document.write("The number is Odd.");
}
// Ans No: 10
var T = +prompt("Enter temperature:");
if (T > 40) {
    document.write("It is too hot outside.");
}
else if (T > 30) {
    document.write("The Weather today is Normal.");
}
else if (T > 20) {
    document.write("Today's Weather is cool.");
}
else if (T > 10) {
    document.write("OMG! Today's weather is so Cool.");
}
else {
    document.write("Weather is cold.");
}
// Ans No: 11
var num1 = +prompt("Enter first number:");
var num2 = +prompt("Enter second number:");
var operator = prompt("Enter operation (+, -, *, /, %):");
var result;
if (operator === "+") {
    result = num1 + num2;
}
else if (operator === "-") {
    result = num1 - num2;
}
else if (operator === "*") {
    result = num1 * num2;
}
else if (operator === "/") {
    result = num1 / num2;
}
else if (operator === "%") {
    result = num1 % num2;
}
else {
    result = "Invalid operator";
}
document.write("First Number: " + num1 + "<br>");
document.write("Second Number: " + num2 + "<br>");
document.write("Operation: " + operator + "<br>");
document.write("Result: " + result);
// CHAPTER NO: 12 & 13
// Ans no: 1
var ch = prompt("Enter a single character:");
var ascii = ch.charCodeAt(0);
if (ascii >= 48 && ascii <= 57) {
    document.write("It is a Number.");
}
else if (ascii >= 65 && ascii <= 90) {
    document.write("It is an Uppercase Letter.");
}
else if (ascii >= 97 && ascii <= 122) {
    document.write("It is a Lowercase Letter.");
}
else {
    document.write("It is a special character.");
}
// Ans no: 2
var num1 = +prompt("Enter first integer:");
var num2 = +prompt("Enter second integer:"); 
if (num1 > num2) {
    document.write("The larger number is: " + num1);
}
else if (num2 > num1) {
    document.write("The larger number is: " + num2);
}
else {
    document.write("Both numbers are equal.");
}
// Ans no: 3
var number = +prompt("Enter a number:");
if (number > 0) {
    document.write("The number is Positive.");
}
else if (number < 0) {
    document.write("The number is Negative.");
}
else {
    document.write("The number is Zero.");
}
// Ans no: 4
var ch = prompt("Enter a single character:");
ch = ch.toLowerCase();
if (ch.length === 1 && 
   (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u")) {
    
    document.write("true");
}
else {
    document.write("false");
}
// Ans no: 5
var correctPassword = "abc123";
var userPassword = prompt("Enter your password:");
if (userPassword === null || userPassword === "") {
    document.write("Please enter your password");
}
else if (userPassword === correctPassword) {
    document.write("Correct! The password you entered matches the original password");
}
else {
    document.write("Incorrect password");
}
// Ans no: 6
var greeting;
var hour = 13;
if (hour < 18) {
    greeting = "Good day";
} 
else {
    greeting = "Good evening";
}
document.write(greeting);
// Ans no: 7
var time = prompt("Enter time in 24-hour format (e.g., 1900):");
time = parseInt(time);
if (time >= 0 && time < 1200) {
    document.write("Good Morning!");
}
else if (time >= 1200 && time < 1700) {
    document.write("Good Afternoon!");
}
else if (time >= 1700 && time < 2100) {
    document.write("Good Evening!");
}
else if (time >= 2100 && time <= 2359) {
    document.write("Good Night!");
}
else {
    document.write("Invalid Time");
}
// CHAPTER NO: 10
// Ans No: 1
var city = "Karachi";
if (city === "Karachi") {
    console.log("The City Of Lights");
}
// Ans No: 2
var x = 10;
var y = 10;
if (x === y) {
    var zValue = prompt("Enter the value of z:");
}
// Ans No: 3
var ZipCode = prompt("Enter your Zip Code:");
if (ZipCode === "10010") {
    alert("Karachi");
} 
else {
    alert("Please write correct city");
}
// Ans No: 4
var x = 5;  
if (x === 5) {
    x = 1;   
}
console.log(x);
// CHAPTER NO: 11
// Ans No:1
if (a !== b) {
}
// Ans No:2
if (a >= b) {
}
// Ans No:3
if (x !== 10) {
    x = 5;
}
// Ans No:4
var num = 5;
if (num !== 10) {
    alert("Congratulations!");
}
// Ans No:5
var firstName = prompt("Enter your first name:");
if (firstName !== "Ali") {
    alert("No match");
}
// CHAPTER NO: 12
// Ans No: 1
var a = 10;
var b = 5;
if (a >= b) {
    alert("a is greater than or equal to b");
} else {
    alert("a is less than b");
}
// Ans No: 2
var percentage = (obtainedMarks / totalMarks) * 100;
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Obtained Marks: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
if (percentage >= 80) {
    document.write("Grade: A");
}
else if (percentage >= 60) {
    document.write("Grade: B");
}
else if (percentage >= 40) {
    document.write("Grade: C");
}
else {
    document.write("Grade: Fail");
}
// Ans No: 3
var a = 5;
if (a === 10) {
    alert("a is 10");
} 
else {
    alert("The correct value of a is 10");
}
// Ans No: 4
if (city.toLowerCase() === "karachi") {
}
// CHAPTER NO: 13
// Ans No: 1
if (a === b && c === d) {
}
// Ans No: 2
if (a === b || c !== d) {
}
// Ans No: 3
if ((name === "Hamza" || name === "Arsalan") && age < 60) {
}
// Ans No: 4
var num1 = 5;
var num2 = 10;
if (num1 < num2 || num1 > num2) {
    alert("Numbers are not equal");
}
// Ans no: 5
var firstName = "Mehak";
var lastName = "Khan";
var userFirst = prompt("Enter your first name:");
var userLast = prompt("Enter your last name:");
if (userFirst === firstName && userLast === lastName) {
    alert("Name matched!");
}
// CHAPTER NO: 14
// Ans No: 1
var password = prompt("Enter your password:");
if (password !== null && password !== "") {
    if (password.length <= 5) {
        alert("Password must be greater than 5");
    } 
    else {
        alert("OK");
    }
}
// Ans No: 2
var a = 1;
var c = "Max";
if (a === 1) {
    if (c === "Max") {
        alert("OK");
    }
}
// Ans No: 3
if (a === 1 && c === "Max") {
    alert("OK");
}
// Ans No: 4
var num1 = 10;
var num2 = 10;
if (num1 === num2) {
    if (num1 <= num2) {
        alert("Both conditions are true");
    }
}
// HOME (PDF)
// CHAPTER NO: 15
// Ans No: 1
var arr = [];
// Ans No: 2
var fruits = ["Apple"];
// Ans No: 3
var alphabet = ["h","i","j","k"];
alert(alphabet[2]);
// Ans No: 4
var alphabet = ["h","i","j","k","l","m","n","o"];
alert(alphabet.length);
// Ans No: 5
var names = ["Ali"];
names[1] = "Ahmed";
alert(names[1]);
// CHAPTER NO: 16 (II)
// Ans No: 1
var fruits = ["Apple"];
fruits.push("Mango");
alert(fruits[fruits.length - 1]);
// Ans No: 2
var Alphabet = ["h","i","j","k"];
Alphabet.pop();
// Ans No: 3
var Alphabet = ["h","i","j","k"];
Alphabet.push(5);
// CHAPTER NO: 16 (III)
// Ans No: 1
var sizes = ["S", "M", "XL", "XXL", "XXXL"];
sizes.shift();
// Ans No: 2
var sizes = ["S", "M", "XL", "XXL", "XXXL"];
sizes.unshift(1, 2, 3);
// Ans No: 3
var colors = ["Red"];
colors.unshift("Blue");
alert(colors[0]);
// Ans No: 4
var sizes = ["S", "M", "XL", "XXL", "XXXL"];
sizes.splice(2, 0, "L");
// Ans No: 5
var sizes = ["S", "M", "XL", "XXL", "XXXL"];
var regSizes = sizes.slice(0, 3);
// Ans No: 6
var pets = ["dog", "cat", "ox", "duck", "frog"];
pets.splice(1, 3, "lion", "tiger");
// Ans No: 7
var pets = ["dog", "cat", "ox", "duck", "frog"];
pets.splice(1, 2);
// Ans No: 8
var pets = ["dog", "cat", "ox", "duck", "frog", "flea"];
var newPets = pets.slice(3, 5);
// CHAPTER ARRAYS
// Ans NO: 1
var students = [];
// Ans NO: 2
var students = new Array();
// Ans NO: 3
var fruits = ["Apple", "Mango", "Banana"];
// Ans NO: 4
var numbers = [10, 20, 30, 40];
// Ans NO: 5
var flags = [true, false, true];
// Ans NO: 6
var mixedArray = ["Ali", 25, true, "Karachi"];
// Ans NO: 7
var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
document.write("<h2>Qualifications:</h2>");
document.write("<ol>");
for (var i = 0; i < qualifications.length; i++) {
    document.write("<li>" + qualifications[i] + "</li>");
}
document.write("</ol>");
// Ans NO: 8
var students = ["Ali", "Sara", "Ahmed"];
var scores = [420, 380, 450];
var totalMarks = 500;
for (var i = 0; i < students.length; i++) {
    var percentage = (scores[i] / totalMarks) * 100;
    document.write("Score of " + students[i] + " is " + scores[i] + 
    ". Percentage: " + percentage + "%<br>");
}
// Ans NO: 9
var colors = ["Red", "Green", "Blue"];
document.write("<b>Initial Colors:</b> " + colors + "<br><br>");
var addStart = prompt("Which color do you want to add to the beginning?");
colors.unshift(addStart);
document.write("<b>After adding to beginning:</b> " + colors + "<br><br>");
var addEnd = prompt("Which color do you want to add to the end?");
colors.push(addEnd);
document.write("<b>After adding to end:</b> " + colors + "<br><br>");
colors.unshift("Purple", "Orange");
document.write("<b>After adding two colors to beginning:</b> " + colors + "<br><br>");
colors.shift();
document.write("<b>After deleting first color:</b> " + colors + "<br><br>");
colors.pop();
document.write("<b>After deleting last color:</b> " + colors + "<br><br>");
var indexAdd = prompt("At which index do you want to add a color?");
var colorName = prompt("Enter color name:");
colors.splice(indexAdd, 0, colorName);
document.write("<b>After adding at desired index:</b> " + colors + "<br><br>");
var indexDelete = prompt("At which index do you want to delete color(s)?");
var deleteCount = prompt("How many colors do you want to delete?");
colors.splice(indexDelete, deleteCount);
document.write("<b>After deleting from desired index:</b> " + colors + "<br><br>");
// Ans NO: 10
var scores = [320, 230, 480, 120];
document.write("<b>Scores of Students:</b> " + scores + "<br>");
scores.sort(function(a, b) {
    return a - b;
});
document.write("<b>Ordered Scores (Ascending):</b> " + scores);
// Ans NO: 11
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
document.write("<b>All Cities:</b> " + cities + "<br><br>");
var selectedCities = cities.slice(0, 3);
document.write("<b>Selected Cities:</b> " + selectedCities);
// Ans NO: 12
var arr = ["This ", " is ", " my ", " cat"];
var result = arr.join("");
document.write("<b>Array:</b> " + arr + "<br><br>");
document.write("<b>String:</b> " + result);
// Ans NO: 13
var queue = [];
queue.push("Keyboard");
queue.push("Mouse");
queue.push("Printer");
document.write("<b>Devices:</b> " + queue + "<br><br>");
document.write(queue.shift() + "<br>");
document.write(queue.shift() + "<br>");
document.write(queue.shift() + "<br>");
// Ans NO: 14
var stack = [];
stack.push("Keyboard");
stack.push("Mouse");
stack.push("Printer");
document.write("<b>Devices:</b> " + stack + "<br><br>");
document.write(stack.pop() + "<br>");
document.write(stack.pop() + "<br>");
document.write(stack.pop() + "<br>");
// Ans NO: 15
var phones = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
document.write("<h3>Select Phone Manufacturer</h3>");
document.write("<select>");
for (var i = 0; i < phones.length; i++) {
    document.write("<option>" + phones[i] + "</option>");
}
document.write("</select>");
// CHAPTER NO: 17-20
// Ans No: 1
var arr = [];
// Ans No: 2
var matrix = [
  [0, 1, 2, 3],
  [1, 0, 1, 2],
  [2, 1, 0, 1]
];
for (var i = 0; i < matrix.length; i++) {
  document.write(matrix[i].join(" ") + "<br>");
}
// Ans No: 3
for (var i = 1; i <= 10; i++) {
  document.write(i + "<br>");
}
// Ans No: 4
var num = prompt("Enter table number:");
var length = prompt("Enter table length:");
for (var i = 1; i <= length; i++) {
  document.write(num + " x " + i + " = " + (num * i) + "<br>");
}
// Ans No: 5
var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
for (var i = 0; i < fruits.length; i++) {
  document.write("Element at index " + i + " is " + fruits[i] + "<br>");
}
// Ans No: 6
for (var i = 1; i <= 15; i++) {
  document.write(i + ", ");
}
document.write("<br><br>");
for (var i = 10; i >= 1; i--) {
  document.write(i + ", ");
}
document.write("<br><br>");
for (var i = 0; i <= 20; i += 2) {
  document.write(i + ", ");
}
document.write("<br><br>");
for (var i = 1; i < 20; i += 2) {
  document.write(i + ", ");
}
document.write("<br><br>");
for (var i = 2; i <= 20; i += 2) {
  document.write(i + "k, ");
}
// Ans No: 7
var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var userInput = prompt("Welcome! What do you want to order?");
var found = false;
for (var i = 0; i < A.length; i++) {
  if (A[i] === userInput) {
    found = true;
    break;
  }
}
if (found) {
  alert(userInput + " is available in our bakery.");
} else {
  alert(userInput + " is not available in our bakery.");
}
// Ans No: 8
var A = [24, 53, 78, 91, 12];
var largest = A[0];
for (var i = 1; i < A.length; i++) {
  if (A[i] > largest) {
    largest = A[i];
  }
}
document.write("Largest number is: " + largest);
// Ans No: 9
var A = [24, 53, 78, 91, 12];
var smallest = A[0];
for (var i = 1; i < A.length; i++) {
  if (A[i] < smallest) {
    smallest = A[i];
  }
}
document.write("Smallest number is: " + smallest);
// Ans No: 10
for (var i = 5; i <= 100; i += 5) {
  document.write(i + ", ");
}