function register() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  if (!email || !password) {
    message.textContent = "Заполни все поля";
    message.style.color = "yellow";
    message.classList.add("show");
    return;
  }

  localStorage.setItem("userEmail", email);
  localStorage.setItem("userPassword", password);

  message.textContent = "✅ Аккаунт создан!";
  message.style.color = "lightgreen";
  message.classList.add("show");

  // через 2 секунды переход
  setTimeout(() => {
    window.location.href = "login.html";
  }, 2000);
}