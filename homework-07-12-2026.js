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

console.log("var: " + vnm);
console.log("var: " + vst);
console.log("var: " + vbl);
console.log("var: " + vnl);
console.log("var: " + vundf);
console.log("var: " + vobj);
console.log("***");

console.log("let: " + lnm);
console.log("let: " + lst);
console.log("let: " + lbl);
console.log("let: " + lnl);
console.log("let: " + lundf);
console.log("let: " + lobj);
console.log("***");

console.log("const: " + cnm);
console.log("const: " + cst);
console.log("const: " + cbl);
console.log("const: " + cnl);
console.log("const: " + cundf);
console.log("const: " + cobj);