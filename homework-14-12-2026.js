//task 1
//Создание класса: Создайте класс Product (Товар) с двумя свойствами: name (название) и price (цена). Не забудьте про конструктор.

class Product{
    #name;
    #price;

    constructor(name, price){
        this.#name = name;
        this.#price = price;
    }

    getName(){
        return this.#name;
    }

    getPrice(){
        return this.#price;
    }    

    //task 1
    //Добавление метода: Добавьте в класс Product метод getPriceWithDiscount(discount), который принимает скидку в процентах (например, 10) и возвращает новую цену с учетом скидки.
    getPriceWithDiscount(discount) {
        return this.#price/100 * (100-discount);
    }
}
//task 1
//Создание экземпляров: Создайте два экземпляра класса Product: "Телефон" за 50000 и "Ноутбук" за 120000. Выведите в консоль их названия и цены со скидкой 15%.
const phone = new Product("Телефон", 50000);
const laptop = new Product("Ноутбук", 120000);

console.log(phone.getName() + ": " + phone.getPriceWithDiscount(15));
console.log(laptop.getName() + ": " + laptop.getPriceWithDiscount(15));

//task 2
//Создайте класс Customer (Покупатель). У него должны быть публичное свойство name и приватное свойство #customerID, которое генерируется как случайное число при создании объекта.

class Customer{
    name; 
    #customerID;

    constructor(name = "Default Name"){
        this.name = name;
        this.#customerID = Math.round(Math.random()*100);
    }

    //task 2
    //Публичный метод для приватного свойства: Добавьте в класс Customer публичный метод getCustomerInfo(), который будет возвращать строку вида: "Покупатель: [имя], ID: [айди]". 

    getCustomerInfo(){
        return "Покупатель: " + this.name + ", ID: " + this.#customerID;
    }
}

//task 2
//Убедитесь, что получить доступ к #customerID напрямую невозможно.
const customer = new Customer();
//console.log(customer.#customerID); - doesn't allow
//console.log(customer.customerID); - returns umdefined
console.log(customer.getCustomerInfo());

//task 3
//Родительский класс: Создайте родительский класс Shape (Фигура). У него должен быть один метод getArea(), который возвращает строку "Это площадь фигуры".

class Shape{
    getArea(){
        return "Это площадь фигуры";
    }
}

//task 3
//Дочерний класс (Прямоугольник): Создайте класс Rectangle, который наследуется от Shape. Его конструктор должен принимать width (ширину) и height (высоту).
class Rectangle extends Shape{
    #width;
    #height;

    constructor(width, height){
        super();
        this.#width = width;
        this.#height = height;
    }

    //task 4
    // Переопределение метода: В дочерних классах Rectangle и Circle переопределите метод getArea().
    //В Rectangle он должен возвращать width * height.
    getArea(){
        return this.#width * this.#height;
    } 
} 

//task3
//Дочерний класс (Круг): Создайте еще один класс Circle, который тоже наследуется от Shape. Его конструктор должен принимать radius (радиус).
class Circle extends Shape{
    #radius;

    constructor (radius){
        super();
        this.#radius = radius;
    }

    //task 4
    // Переопределение метода: В дочерних классах Rectangle и Circle переопределите метод getArea().
    //В Circle он должен возвращать Math.PI * radius * radius.
    getArea(){
        return Math.PI * this.#radius * this.#radius;
    }
}

const shape = new Shape();
const rectangle = new Rectangle(2, 3);
const circle = new Circle(3);

console.log(shape.getArea());
console.log(rectangle.getArea());
console.log(circle.getArea());

//task 4
// Создайте родительский класс User с конструктором, который принимает name, и методом greet(), выводящим "Привет, я User!"
class User{
    #name;

    constructor(name){
        this.#name = name;
    }

    greet(){
        console.log("Привет, я " + this.#name);
    }
}

//task 4
//Затем создайте дочерний класс Admin, который наследуется от User. В конструкторе Admin используйте super() для передачи name родителю.
class Admin extends User{
    
    constructor(name){
        super(name);
    }
}

const user = new User("User");
const admin = new Admin("Admin");
user.greet();
admin.greet();

//task 5
//Создайте класс BankAccount с "защищенным" свойством _balance
class BankAccount {
    _balance;

    constructor(balance = 0){
        this._balance = balance;
    }
}

//task 5
//Создайте дочерний класс SavingsAccount (Сберегательный счет), у которого будет метод addInterest(rate). Этот метод должен увеличивать _balance на указанный процент rate, используя свойство из родительского класса.
class SavingsAccount extends BankAccount{
    addInterest(rate){
        return this._balance = (this._balance * (100 + rate))/100
    }
}

const acc = new SavingsAccount(100);
console.log(acc.addInterest(10));

//task 5
//Создайте класс Order (Заказ).
class Order {
    //task 5
    //Он должен содержать приватное поле #products (массив).
    #products = [];

    //task 5
    //Иметь публичный метод addProduct(product), который добавляет экземпляр класса Product (из Задания 1) в заказ.
    addProduct(product){
        this.#products.push(product);
    }

    //task 5
    //Иметь публичный метод getTotalPrice(), который рассчитывает и возвращает общую стоимость всех товаров в заказе.
    getTotalPrice(){
        let sum = 0;
        for (const product of this.#products){
            sum += product.getPrice();
        }
        return sum;
    }
}

const order = new Order();
order.addProduct(phone);
order.addProduct(laptop);
console.log(order.getTotalPrice());