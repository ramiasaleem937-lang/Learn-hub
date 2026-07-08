let slides = document.querySelectorAll(".slide");
let dots = document.querySelectorAll(".dot");
let next = document.querySelector(".next");
let prev = document.querySelector(".prev");

let index = 0;

function showSlide(i) {
    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    slides[i].classList.add("active");
    dots[i].classList.add("active");
}

next.onclick = function () {
    index++;
    if (index >= slides.length) {
        index = 0;
    }
    showSlide(index);
}

prev.onclick = function () {
    index--;
    if (index < 0) {
        index = slides.length - 1;
    }
    showSlide(index);
}

setInterval(function () {
    index++;
    if (index >= slides.length) {
        index = 0;
    }
    showSlide(index);
}, 4000);

dots.forEach((dot, i) => {
    dot.onclick = function () {
        index = i;
        showSlide(index);
    }
});
const topBtn=document.getElementById("topBtn");

window.onscroll=function(){

if(document.documentElement.scrollTop>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

}

topBtn.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

}
const form = document.getElementById("newsletterForm");

if(form){
    form.addEventListener("submit", function(e){

        e.preventDefault();

        document.getElementById("subscribeMessage").innerHTML =
        "✅ Thank you for subscribing!";

        form.reset();

    });
}