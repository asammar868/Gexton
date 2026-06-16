let index = 0;


let slidesTrack = document.querySelector(".slides");

let dots = document.querySelectorAll(".dots span");



function showSlide() {


    slidesTrack.style.transform =
        `translateX(-${index * 100}%)`;



    dots.forEach(dot => {

        dot.classList.remove("active");

    });


    dots[index].classList.add("active");


}



function nextSlide() {


    index++;


    if (index >= slidesTrack.children.length) {

        index = 0;

    }


    showSlide();


}



function prevSlide() {


    index--;


    if (index < 0) {

        index = slidesTrack.children.length - 1;

    }


    showSlide();


}




function goSlide(num) {


    index = num;

    showSlide();


}



setInterval(nextSlide, 3000);


showSlide();