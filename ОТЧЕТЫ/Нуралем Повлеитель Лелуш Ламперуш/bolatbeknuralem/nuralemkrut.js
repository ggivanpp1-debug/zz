function openLogin() {
    document.getElementById("loginBox").style.display = "block";
}

// КАЛЬКУЛЯТОР
function add() {
    let a = Number(document.getElementById("a").value);
    let b = Number(document.getElementById("b").value);
    document.getElementById("result").innerText = a + b;
}

// ФОРМА
function validateForm() {
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    if (!email || !phone) {
        alert("Заполните поля!");
        return false;
    }
    return true;
}

// ЛОГИН
let isLogin = true;

function toggleForm() {
    isLogin = !isLogin;
    document.getElementById("loginTitle").innerText = isLogin ? "Вход" : "Регистрация";
}

function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || {};

    if (isLogin) {
        if (users[user] === pass) {
            alert("Добро пожаловать " + user);
        } else {
            alert("Ошибка");
        }
    } else {
        users[user] = pass;
        localStorage.setItem("users", JSON.stringify(users));
        alert("Зарегистрирован!");
    }
}

// ЯЗЫК
function toggleLang() {
    let el = document.getElementById("langs");
    el.style.display = el.style.display === "block" ? "none" : "block";
}

function setLang(lang) {
    if (lang === "en") {
        document.getElementById("title").innerText = "Online Consulting";
    }
    if (lang === "kz") {
        document.getElementById("title").innerText = "Онлайн кеңес";
    }
    if (lang === "ru") {
        document.getElementById("title").innerText = "Онлайн консультации";
    }
}