function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email === "" || password === "") {
    alert("Заполните все поля");
    return;
  }

  alert("Вы вошли!");
}