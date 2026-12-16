function toggleMenu() {
    var menu = document.getElementById("myNav");
    if (menu.classList.contains("show")) {
        menu.classList.remove("show");
    }
    else {
        menu.classList.add("show");
    }
}

function closeMenu() {
    var menu = document.getElementById("myNav");
    menu.classList.remove("show");
}

function sendForm() {
  // 1. Находим поля, тексты ошибок и саму форму
  var nameInput = document.getElementById("userName");
  var phoneInput = document.getElementById("userPhone");
  var nameError = document.getElementById("nameError");
  var phoneError = document.getElementById("phoneError");
  var form = document.getElementById("myForm");

  // 2. Сначала прячем старые ошибки и убираем красные рамки
  nameError.classList.remove("show");
  phoneError.classList.remove("show");
  nameInput.classList.remove("contacts__input--error");
  phoneInput.classList.remove("contacts__input--error");

  // 3. Берем значения из полей
  var name = nameInput.value.trim();
  var phone = phoneInput.value;
  var cleanPhone = phone.replace(/\D/g, ""); // Оставляем только цифры

  // 4. Флажок: были ли ошибки
  var hasError = false;

  // 5. Проверяем имя
  if (name.length < 2) {
    nameError.innerHTML = "Пожалуйста, введите имя (минимум 2 буквы)";
    nameError.classList.add("show");
    nameInput.classList.add("contacts__input--error");
    hasError = true;
  } else if (!/^[а-яА-ЯёЁa-zA-Z\s]+$/.test(name)) {
    nameError.innerHTML = "Имя должно состоять только из букв";
    nameError.classList.add("show");
    nameInput.classList.add("contacts__input--error");
    hasError = true;
  }

  // 6. Проверяем телефон
  if (cleanPhone.length < 10) {
    phoneError.innerHTML = "Введите телефон (минимум 10 цифр)";
    phoneError.classList.add("show");
    phoneInput.classList.add("contacts__input--error");
    hasError = true;
  } else if (cleanPhone.length > 12) {
    phoneError.innerHTML = "Слишком длинный номер телефона";
    phoneError.classList.add("show");
    phoneInput.classList.add("contacts__input--error");
    hasError = true;
  }

  // 7. Если есть хоть одна ошибка — дальше не отправляем
  if (hasError === true) {
    return;
  }

  // 8. Если всё правильно — показываем успех
  alert("Спасибо, " + name + "! Мы свяжемся с вами в течение 15 минут.");

  // Очищаем форму
  form.reset();
}

var date = new Date();
var currentYear = date.getFullYear();
document.getElementById("year").innerHTML = currentYear;

window.onscroll = function () {
    var header = document.getElementById("myHeader");
    if (window.scrollY > 50) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }
};