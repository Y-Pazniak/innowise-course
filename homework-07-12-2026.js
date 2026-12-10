//task-01
//Задание: Создайте переменные разных типов используя различные виды переменных(var/let/const) 
// (number, string, boolean, null, undefined, object) и выведите их в консоль.

var vnm = 1;
var vst = "var s1";
var vbl = true;
var vnl = null;
var vundf = undefined;
var vobj = {
    name: "var object",
    type: "object"
};

let lnm = 1;
let lst = "let s1";
let lbl = true;
let lnl = null;
let lundf = undefined;
let lobj = {
    name: "let object",
    type: "object"
};

const cnm = 1;
const cst = "const s1";
const cbl = true;
const cnl = null;
const cundf = undefined;
const cobj = {
    name: "const object",
    type: "object"
};

console.log(vnm);
console.log(vst);
console.log(vbl);
console.log(vnl);
console.log(vundf);
console.log(vobj);
console.log("***");

console.log(lnm);
console.log(lst);
console.log(lbl);
console.log(lnl);
console.log(lundf);
console.log(lobj);
console.log("***");

console.log(cnm);
console.log(cst);
console.log(cbl);
console.log(cnl);
console.log(cundf);
console.log(cobj);

//task-02
//Задание:
//Создайте строку "JavaScript Basics".
//Выведите ее длину.
//Переведите ее в верхний и нижний регистр.
//Вырежьте слово "Basics" и замените его на "Fundamentals".

const str = "JavaScript Basics";
const strUp = str.toUpperCase();
const strDown = str.toLowerCase();
const strReplace = str.replace("Basics", "Fundamentals");
console.log(str.length);

//task-03
//3. Методы чисел (Number)
//Задание:
//Дано число 123.456789.
//Округлите его до 2 знаков после запятой.
//Преобразуйте его в строку

const num = 123.456789;
const numRounded = Math.round(num*100)/100;
const stringNum = String(numRounded);
console.log(numRounded);
console.log(stringNum);

//task-04
//Задание:
//Объявите переменную с let, присвойте ей значение, а затем измените его.
//Объявите переменную с var и переинициализируйте ее.

let num1 = 1;
console.log(num1);
num1 = 2;
console.log(num1);
var num2 = 1;
console.log(num2);
var num2 = 2;
console.log(num2);

//task-05
//Задание:
//Сравните числа 5 и "5" с помощью == и ===. Объясните разницу.
//Проверьте, больше ли 10 чем 5 и меньше ли 3 чем 1.

console.log(5 == "5"); //without types checking - not recommended
console.log(5 === "5"); //with types checking - recommended
console.log(10 > 5);
console.log(10 > "5"); //also without types checkin
console.log("10" > "5"); //wtf
console.log(3 < 1);


//task-06
//6. Условные операторы (if...else)
//Задание:
//Напишите код, который проверяет, является ли число четным или нечетным.

function isEven(num){
    if(num % 2 === 0) {
        return true;
    } else {
        return false; 
    }
}

console.log("***");
console.log(isEven(2));
console.log(isEven(1));
console.log(isEven(0));
console.log(isEven(-1));
console.log(isEven(-2));

//task-07
//7. Логические операторы (&&, ||, !)
//Задание:
//Проверьте, что число находится в диапазоне от 10 до 20.
//Проверьте, что строка не пустая и ее длина больше 5.

function checkNumber(num){
    if(num <= 20 && num >= 10) {
        return true;
    } else {
        return false; 
    }
}

function checkString(str){
    if(str !== "" && str.length > 5) {
        return true;
    } else {
        return false; 
    }
}

console.log("***");
console.log(checkNumber(9));
console.log(checkNumber(10));
console.log(checkNumber(11));
console.log(checkNumber(19));
console.log(checkNumber(20));
console.log(checkNumber(21));

console.log("***");
console.log(checkString(""));
console.log(checkString("a"));
console.log(checkString("abcde"));
console.log(checkString("abcdef"));

//task-08
//8. Массивы (создание и методы)
//Задание:
//Создайте массив [1, 2, 3, 4, 5].
//Добавьте элемент в конец и удалите первый элемент.
//Найдите индекс числа 3.

console.log("***");
const arr = [1, 2, 3, 4, 5];
console.log(arr);
arr.push(6);
console.log(arr);
arr.shift();
console.log(arr);
console.log(arr.indexOf(3));

//task-09
//9. Объекты (создание и доступ к свойствам)
//Задание:
//Создайте объект user с полями(ключами) name, age, isAdmin.
//Измените возраст и добавьте новое поле email.

console.log("***")
const user = {
    name: "User",
    age: 20,
    isAdmin: true
};
console.log(user);
user.age = 21;
user.email = "super-user@gmail.com";
console.log(user);

//task-10
//10. Цикл for
//Задание:
//Выведите все числа от 1 до 10 с помощью цикла for.

for(let i = 1; i < 11; i++){
    console.log(i);
}

//task-11
//Задание:
//Выведите числа от 10 до 1 в обратном порядке с помощью while.

console.log("***");
let count = 10;
while(count > 0) {
    console.log(count);
    count--;
}

//task-12
//Задание:
//Дан массив ["apple", "banana", "cherry"].
//Выведите каждый элемент в консоль с помощью цикла.

console.log("***");
const arrFruits = ["apple", "banana", "cherry"];
for(let i = 0; i < arrFruits.length; i++){
    console.log(arrFruits[i]);
}

//task-13
//Задание:
//Дан объект { name: "John", age: 25, city: "New York" }.
//Выведите все его ключи и значения.

console.log("***");
const john = { 
    name: "John", 
    age: 25, 
    city: "New York" 
}
console.log(Object.entries(john));

//task-14
//Задание:
//Напишите код, который выводит числа от 1 до 100, но для кратных 3 пишет "Fizz", а для кратных 5 — "Buzz".

console.log("***");
for(let i = 1; i < 101; i++) {
    if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }    
}

//task-15
//Задание:
//Преобразуйте строку "123" в число и число 456 в строку.

console.log("***");
const s2 = "123";
const num3 = Number(s2);
console.log(typeof num3);

const num4 = 456;
const s3 = String(num4);
console.log(typeof s3);

//task-16
//Задание:
//Дан массив [10, 20, 30, 40, 50].
//Проверьте, есть ли в нем число 30.

console.log("***");
const arr1 = [10, 20, 30, 40, 50];
console.log(arr1.includes(30));

//task-17
//Задание:
//Объедините два массива [1, 2, 3] и [4, 5, 6] в один.

const arrMerge1 = [1, 2, 3];
const arrMerge2 = [4, 5, 6];

const arrMergeResult = [...arrMerge1, ...arrMerge2];
console.log("***");
console.log(arrMergeResult);

//task-18
//Задание:
//Напишите код, который находит наибольшее из трех чисел в массиве [1,11,5].

function printMax(arr) {
    let max = -Number.MAX_VALUE;

    for(let i = 0; i < arr.length; i++){
        const local = arr[i];
        if (local > max) {
            max = local; 
        }
    }
    console.log("max: " + max);
}
console.log("***");
printMax([1,11,5]);