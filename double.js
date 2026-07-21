
function openLogin(){
document.getElementById("loginModal").style.display="block";
}

function closeLogin(){
document.getElementById("loginModal").style.display="none";
}

function openSignup(){
document.getElementById("signupModal").style.display="block";
}

function closeSignup(){
document.getElementById("signupModal").style.display="none";
}

window.onclick=function(event){
let login=document.getElementById("loginModal");
let signup=document.getElementById("signupModal");

if(event.target==login){
login.style.display="none";
}

if(event.target==signup){
signup.style.display="none";
}
}

function toggleMenu(){
    const navLinks = document.querySelector(".nav-links");
    navLinks.classList.toggle("active");
}
document.querySelectorAll(".dropdown > a").forEach(item => {
    item.addEventListener("click", function(e) {
        if(window.innerWidth <= 992){
            e.preventDefault();
            this.nextElementSibling.classList.toggle("show");
        }
    });
});