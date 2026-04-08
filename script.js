// const mobilebtn=document.getElementsByClassName(".menubutton");

// const fornav=document.getElementsByClassName(".nav-link");
    

// mobilebtn.addEventListener("click",()=>{
//     fornav.classlist.add('menubutton')
// });

// MOBILE MENU


// MOBILE MENU

const menu = document.getElementById("menu");
const navLinks = document.getElementById("navLinks");

menu.addEventListener("click", () => {
navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
link.addEventListener("click", () => {
navLinks.classList.remove("active");
});
});


// DARK MODE

const darkBtn = document.getElementById("darkMode");

darkBtn.addEventListener("click", () => {

document.body.classList.toggle("dark");

const icon = darkBtn.querySelector("i");

if(document.body.classList.contains("dark")){
icon.classList.replace("fa-moon","fa-sun");
}else{
icon.classList.replace("fa-sun","fa-moon");
}

});


// NAVBAR SCROLL EFFECT

window.addEventListener("scroll", () => {

const navbar = document.querySelector(".navbar");

if(window.scrollY > 50){
navbar.classList.add("scrolled");
}else{
navbar.classList.remove("scrolled");
}

});



const slides = document.querySelectorAll(".slide");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");
const dotsContainer = document.querySelector(".dots");

let index = 0;

/* create dots */

slides.forEach((_,i)=>{
const dot = document.createElement("div");
dot.classList.add("dot");
if(i===0) dot.classList.add("active");
dotsContainer.appendChild(dot);

dot.addEventListener("click",()=>{
index=i;
showSlide(index);
});
});

const dots = document.querySelectorAll(".dot");

function showSlide(i){

slides.forEach(slide=>slide.classList.remove("active"));
dots.forEach(dot=>dot.classList.remove("active"));

slides[i].classList.add("active");
dots[i].classList.add("active");

}

/* next */

next.onclick=()=>{
index++;
if(index>=slides.length) index=0;
showSlide(index);
};

/* prev */

prev.onclick=()=>{
index--;
if(index<0) index=slides.length-1;
showSlide(index);
};

/* autoplay */

setInterval(()=>{
index++;
if(index>=slides.length) index=0;
showSlide(index);
},5000);

const cards = document.querySelectorAll('.card');

window.addEventListener('scroll', reveal);

function reveal(){
let triggerBottom = window.innerHeight * 0.85;

cards.forEach(card => {
let cardTop = card.getBoundingClientRect().top;

if(cardTop < triggerBottom){
card.style.opacity = "1";
card.style.transform = "translateY(0)";
}else{
card.style.opacity = "0";
card.style.transform = "translateY(50px)";
}
});
}

reveal();