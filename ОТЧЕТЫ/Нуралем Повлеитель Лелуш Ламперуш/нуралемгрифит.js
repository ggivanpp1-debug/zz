// ЛОГИН / ТІРКЕЛУ
const auth = document.getElementById("auth");
const site = document.getElementById("site");
site.style.display = "none";

function register(){
    let login = document.getElementById("login").value;
    let password = document.getElementById("password").value;
    localStorage.setItem("userLogin", login);
    localStorage.setItem("userPassword", password);
    document.getElementById("msg").textContent = "Тіркелу сәтті!";
}

function loginUser(){
    let login = document.getElementById("login").value;
    let password = document.getElementById("password").value;
    let savedLogin = localStorage.getItem("userLogin");
    let savedPassword = localStorage.getItem("userPassword");

    if(login === savedLogin && password === savedPassword){
        auth.style.display = "none";
        site.style.display = "block";
    } else {
        document.getElementById("msg").textContent = "Қате логин немесе пароль!";
    }
}

// ТҮНГІ РЕЖИМ
function toggleDark(){
    document.body.classList.toggle("dark");
}

// ТІЛ АУЫСТЫРУ
function setLang(lang){
    const text = {
        "kk":{
            title:"Online кеңес беру",
            nav1:"Басты бет", nav2:"Біз туралы", nav3:"Қызметтер", nav4:"Байланыс",
            homeTitle:"Сізге көмектесеміз", homeText:"Бұл сайтта онлайн кеңес алуға болады",
            aboutTitle:"Біз туралы", aboutText:"Бұл сайт қаржылық және психологиялық кеңес беру үшін жасалған",
            serviceTitle:"Қызметтер",
            serv1:"Қаржылық кеңес", servText1:"Ақша жоспарлау, бюджет жасау",
            serv2:"Психологиялық кеңес", servText2:"Стресс, мотивация, эмоция",
            contactTitle:"Кеңес алу", btn:"Жіберу"
        },
        "ru":{
            title:"Онлайн консультация",
            nav1:"Главная", nav2:"О нас", nav3:"Услуги", nav4:"Контакты",
            homeTitle:"Мы поможем вам", homeText:"На этом сайте можно получить онлайн консультацию",
            aboutTitle:"О нас", aboutText:"Сайт создан для финансовых и психологических консультаций",
            serviceTitle:"Услуги",
            serv1:"Финансовая консультация", servText1:"Планирование бюджета",
            serv2:"Психологическая консультация", servText2:"Стресс и мотивация",
            contactTitle:"Получить консультацию", btn:"Отправить"
        },
        "en":{
            title:"Online consultation",
            nav1:"Home", nav2:"About", nav3:"Services", nav4:"Contact",
            homeTitle:"We help you", homeText:"You can get online consultation on this website",
            aboutTitle:"About us", aboutText:"The website is created for financial and psychological consultation",
            serviceTitle:"Services",
            serv1:"Financial consultation", servText1:"Budget planning",
            serv2:"Psychological consultation", servText2:"Stress and motivation",
            contactTitle:"Get consultation", btn:"Send"
        }
    };

    let t = text[lang];
    document.getElementById("title").textContent = t.title;
    document.getElementById("nav1").textContent = t.nav1;
    document.getElementById("nav2").textContent = t.nav2;
    document.getElementById("nav3").textContent = t.nav3;
    document.getElementById("nav4").textContent = t.nav4;
    document.getElementById("homeTitle").textContent = t.homeTitle;
    document.getElementById("homeText").textContent = t.homeText;
    document.getElementById("aboutTitle").textContent = t.aboutTitle;
    document.getElementById("aboutText").textContent = t.aboutText;
    document.getElementById("serviceTitle").textContent = t.serviceTitle;
    document.getElementById("serv1").textContent = t.serv1;
    document.getElementById("servText1").textContent = t.servText1;
    document.getElementById("serv2").textContent = t.serv2;
    document.getElementById("servText2").textContent = t.servText2;
    document.getElementById("contactTitle").textContent = t.contactTitle;
    document.getElementById("btn").textContent = t.btn;
}
