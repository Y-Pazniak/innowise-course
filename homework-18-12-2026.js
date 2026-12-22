//task 1
//Задание 1: Создание и обработка успешного промиса
//Задача: Создайте промис, который использует fetch для получения данных о пользователе с id = 5. 
//Если запрос успешен, промис должен разрешиться (resolve) с данными пользователя. 
//Обработайте этот промис с помощью .then(), чтобы вывести в консоль имя и email пользователя.
//URL: https://jsonplaceholder.typicode.com/users/5

const userRequest = fetch("https://jsonplaceholder.typicode.com/users/5")
    .then(responce => responce.json())
    .then(user => {
        console.log(user.name);
        console.log(user.email);
    }
    )
    .catch(err => console.log(err.message));

//task 2
//Задание 2: Создание и обработка промиса с ошибкой
//Задача: Создайте промис, который пытается получить данные о несуществующем пользователе (например, с id = 11). 
// Внутри промиса проверьте response.ok. Если ответ "не окей", отклоните (reject) промис с ошибкой. 
// Обработайте эту ошибку с помощью .catch() и выведите в консоль сообщение "Пользователь не найден".

const user404Request = fetch("https://jsonplaceholder.typicode.com/users/11")
    .then(response => {
        if (!response.ok) {
            throw new Error("Пользователь не найден");
        }
        return response.json();
    }
    )
    .catch(err => {
        console.log(err.message)
    });

//task 3
//Задание 3: Создание промиса с индикатором загрузки
//Задача: Создайте промис, который делает любой запрос (fetch). Перед тем как вернуть промис, выведите в консоль "Загрузка началась...". 
//Используйте .finally() для обработки этого промиса, чтобы вывести "Загрузка завершена" независимо от того, успешно выполнился запрос или нет.

console.log("Загрузка началась...")

const loadingRequest = fetch("https://jsonplaceholder.typicode.com/users/5")
    .then(responce => responce.json())
    .then(user => console.log(user.name))
    .finally(() => console.log("Загрузка завершена"));

//task 4
//Задание 4: Получение списка дел
//Задача: Напишите async функцию getTodos, которая получает список всех дел. 
// Выведите в консоль первые 10 дел. Используйте async/await и try/catch.
//URL: https://jsonplaceholder.typicode.com/todos

async function getTodos() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos");
        const todos = await response.json();

        for (let i = 0; i < 10; i++) {
            const todo = todos[i];
            console.log(todo.id + ": " + todo.title);
        }
    }
    catch (err) {
        console.log(err.message);
    }
}

getTodos();

//task 5
//Задание 5: Цепочка запросов с async/await
//Задача: Напишите async функцию getUserAndPosts. Сначала получите данные о пользователе с id = 2. 
// Затем, используя его id, получите список его постов. Выведите в консоль имя пользователя и количество его постов.
//URL 1: https://jsonplaceholder.typicode.com/users/2 
// URL 2: https://jsonplaceholder.typicode.com/posts?userId=2

async function getUserAndPosts() {
    try {
        const user2Response = await fetch("https://jsonplaceholder.typicode.com/users/2");
        const user2Data = await user2Response.json();

        const user2PostsResponse = await fetch("https://jsonplaceholder.typicode.com/posts?userId=" + user2Data.id);
        const user2PostsData = await user2PostsResponse.json();

        console.log(user2Data.name);
        console.log(user2PostsData.length);

    }
    catch (err) {
        console.log(err.message);
    }
}

getUserAndPosts();

//task 6
//Задание 6: Простой промис на setTimeout
//Задача: Создайте промис myPromise, который через 3 секунды успешно выполняется (resolve) со строкой "Промис выполнен!". 
//Выведите результат в консоль, используя .then().

const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => resolve("Промис выполнен!"), 3000);
});

myPromise.then(result => {
    console.log(result);
}
);

//task 7
//Задание 7: Простой промис с ошибкой
//Задача: Создайте промис, который через 2 секунды отклоняется (reject) с ошибкой "Произошла ошибка!". 
//Обработайте эту ошибку с помощью .catch() и выведите сообщение в консоль.

const myErrorPromise = new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error("Произошла ошибка!")), 2000);
});

myErrorPromise.catch(err => console.log(err.message));

//task 8
//Задание 8: Promise.all
//Задача: Напишите async функцию getParallelData. Используя Promise.all, одновременно запросите данные о пользователе с id = 1 и список всех альбомов. 
// Выведите в консоль имя пользователя и количество полученных альбомов.
//URL 1: https://jsonplaceholder.typicode.com/users/1 URL 2: https://jsonplaceholder.typicode.com/albums

async function getParallelData() {
    try {
        const userRequest = fetch("https://jsonplaceholder.typicode.com/users/1");
        const albumsRequest = fetch("https://jsonplaceholder.typicode.com/albums");

        const [userResponse, albumsResponse] = await Promise.all([userRequest, albumsRequest]);

        const [userData, albumsData] = await Promise.all([
            userResponse.json(),
            albumsResponse.json()
        ])

        console.log(userData.name);
        console.log(albumsData.length);
    }
    catch (err) {
        console.log(err.message);
    }
}

getParallelData();

//Задание 9: Promise.race
//Задача: Создайте два промиса. Первый должен успешно выполниться через 1 секунду, второй — через 2 секунды. 
//Используйте Promise.race чтобы определить, какой из них выполнился первым, и выведите его результат в консоль.

const firstPromise = new Promise((resolve, reject) => {
    setTimeout(() => resolve("The first promise"), 1000)
});
const secondPromise = new Promise((resolve, reject) => {
    setTimeout(() => resolve("The second promise"), 2000)
});

Promise.race([firstPromise, secondPromise])
    .then(result => console.log(result));

//task 10
//Задание 10: Асинхронный метод в классе
//Задача: Создайте класс ApiService. В нём должен быть один async метод getData(endpoint), 
//который принимает часть URL (например, 'users/3' или 'posts/5') и возвращает данные с сервера. 
//Продемонстрируйте работу метода, получив данные о комментарии с id = 1.
//URL: https://jsonplaceholder.typicode.com/comments/1

class ApiService {
    async getData(endpoint) {
        try {
            const request = await fetch("https://jsonplaceholder.typicode.com/" + endpoint);
            return await request.json();
        } catch (err) {
            console.log(err.message);
        }
    }
}

const service = new ApiService();
service.getData("comments/1").then(data => console.log(data));
