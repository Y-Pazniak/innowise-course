//task 1-1
//Напишите функцию add, 
// которая принимает два числа в качестве аргументов и возвращает их сумму.

function add(num1, num2){
    return num1 + num2;
}

console.log(add(1, 2));
console.log(add(-1, -2));

//task 1-2
//Создайте функцию greet, которая принимает имя (строку) и 
// выводит в консоль приветствие, например: "Привет, [имя]!".

function greet(name){
    console.log("Привет, " + name);
}

greet("Геральт из Ривии");
greet("Бильбо Бэггинс из Шира");

//task 1-3
//Напишите функцию isEven, которая принимает одно число и возвращает true, 
// если оно четное, и false в противном случае.

function isEven(num){
    return num %2 === 0;
}

console.log(isEven(2));
console.log(isEven(1));
console.log(isEven(-2));
console.log(isEven(0));

//task 2-1
//Создайте функциональное выражение substract, 
// которое принимает два числа и возвращает их разность.

const substract = function(num1, num2){
    return num1 - num2;
}

console.log(substract(2, 1));
console.log(substract(1, 2));
console.log(substract(0, 2));
console.log(substract(-1, 0));

//task 2-2
//Напишите функциональное выражение calculateArea, 
// которое принимает ширину и высоту и возвращает площадь прямоугольника.

const calculateArea = function(height, width){
    return height * width;
}

console.log(calculateArea(2, 3));
console.log(calculateArea(10, 50));

//task 2-3
//Создайте выражение toUpperCase, 
// которое принимает строку и возвращает ее версию в верхнем регистре.

const toUpperCase = function(str){
    return str.toUpperCase();
}

console.log(toUpperCase("kekeke"));
console.log(toUpperCase("о ПаЛмОлИв МоЙ нЕжНыЙ гЕлЬ 🦜🚿"));

//task 3-1
//функцию в виде стрелочной

const multiply = (a, b) => a * b;

console.log(multiply(2, 2));
console.log(multiply(2, 0));
console.log(multiply(3, 2));

//task 3-2
//Напишите стрелочную функцию getPositiveNumbers, 
// которая принимает массив чисел и возвращает новый массив, содержащий только положительные числа.

const getPositiveNumbers = (arr) => {
    return arr.filter(a => a > 0);
}

console.log(getPositiveNumbers([-1, 0, 1]));
console.log(getPositiveNumbers([-1, -2, 1]));
console.log(getPositiveNumbers([-1, -2, -3]));

//task 3-3
//Создайте стрелочную функцию getStringLength, которая принимает строку и возвращает её длину.

const getStringLength = (str) => str.length;

console.log(getStringLength("12345"));
console.log(getStringLength("123456789"));

//task 4-1
//Создайте IIFE, которая выводит в консоль сообщение "Приложение запущено!" сразу при выполнении скрипта.

(function() {
    console.log("Приложение запущено!");
})();

//task 4-2
//Создайте IIFE, которая получает текущую дату (new Date()) и выводит в консоль только год.

(function(){
    console.log(new Date().getFullYear());
})();

//task 5-1
//Создайте функцию calculate с тремя параметрами: a, b и operation. 
// operation — это callback-функция. 
// Вызовите calculate с двумя разными колбэками: один для сложения, другой для вычитания.

function calculate(a, b, operation){
    return operation(a, b);
}

function add(a, b){
    return a + b;
}

function minus(a, b){
    return a - b;
}

console.log(calculate(2, 2, add));
console.log(calculate(2, 2, minus));

//task 6-1
//Объясните, что выведет в консоль следующий код, и почему.
let myVar = "global";

function checkScope() {
  let myVar = "local";
  console.log(myVar);
}

checkScope();
console.log(myVar);
//вывод кода: 
//local
//global
//потому что мы создали локальную переменную в методе - checkScope - она живет там и видна только там 
//а global вызван вторым - console.log(myVar); ничего не знает о наших махинациях внутри метода checkScope()
//скорее всего myVar = "global" живет вообще какой-то глобальной области памяти, в то время как для myVar = "local" скорее всего выделяется отдельный стек который очищается после завершения работы методы
//а что они называются одинаково и myVar метода перекрывает myVar глобальную - это много где так, затенение называется 