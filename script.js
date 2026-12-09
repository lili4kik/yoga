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
    var name = document.getElementById("userName").value;
    if (name === "") {
        alert("Пожалуйста, напишите ваше имя!");
    }

    else {
        alert("Спасибо, " + name + "! Мы свяжемся с вами в течение 15 минут."); F
        document.getElementById("myForm").reset();
    }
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