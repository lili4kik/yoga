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
  var nameInput = document.getElementById("userName");
  var phoneInput = document.getElementById("userPhone");
  var nameError = document.getElementById("nameError");
  var phoneError = document.getElementById("phoneError");
  var form = document.getElementById("myForm");

  nameError.classList.remove("show");
  phoneError.classList.remove("show");
  nameInput.classList.remove("contacts__input--error");
  phoneInput.classList.remove("contacts__input--error");

  var name = nameInput.value.trim();
  var phone = phoneInput.value;
  var cleanPhone = phone.replace(/\D/g, ""); 

  var hasError = false;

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

  if (hasError === true) {
    return;
  }

  alert("Спасибо, " + name + "! Мы свяжемся с вами в течение 15 минут.");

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