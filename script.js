/* =====================
AURORA COFFEE SCRIPT
===================== */



// CURSOR GLOW

const glow = document.querySelector(".cursor-glow");


document.addEventListener("mousemove", (e)=>{


    if(!glow) return;


    glow.animate({

        left: `${e.clientX - 175}px`,

        top: `${e.clientY - 175}px`

    },

    {

        duration:700,

        fill:"forwards"

    });


});








// HEADER SCROLL EFFECT


const header = document.querySelector(".header");


window.addEventListener("scroll", ()=>{


    if(window.scrollY > 80){


        header.style.background =
        "rgba(255,255,255,.85)";


        header.style.boxShadow =
        "0 20px 50px rgba(8,28,46,.08)";


    } else {


        header.style.background =
        "rgba(255,255,255,.65)";


        header.style.boxShadow =
        "none";


    }


});









// SMOOTH REVEAL


const revealElements =
document.querySelectorAll(
".story, .signature, .drink-block, .location, .gallery, .contact"
);



const observer =
new IntersectionObserver(
(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.classList.add("show");


}


});


},

{

threshold:.15

}

);



revealElements.forEach(el=>{

observer.observe(el);

});









// BUTTON EFFECT


const buttons =
document.querySelectorAll(
".lime-btn, .order-btn"
);



buttons.forEach(button=>{


button.addEventListener("mouseenter", ()=>{


button.style.transform =
"translateY(-5px)";


});



button.addEventListener("mouseleave", ()=>{


button.style.transform =
"translateY(0)";


});


});









// IMAGE PARALLAX


const images =
document.querySelectorAll(
".hero-image img, .story-image img, .signature-image img"
);



window.addEventListener(
"scroll",
()=>{


let scroll =
window.scrollY;



images.forEach(img=>{


const speed = .08;


img.style.transform =
`translateY(${scroll * speed}px)`;


});



});









// MOBILE MENU READY


const createMenu = ()=>{


const nav =
document.querySelector(".navigation");


if(window.innerWidth <= 900 && nav){


nav.dataset.mobile = "true";


}



};



createMenu();


window.addEventListener(
"resize",
createMenu
);

// AURORA CENTER SCROLL EFFECT

const aurora = document.querySelector(".hero-background");


window.addEventListener("scroll", ()=>{


    if(!aurora) return;


    const scroll = window.scrollY;


    const move = scroll * 0.45;


    aurora.style.transform =
    `
    translate(-50%, ${move}px)
    `;


    aurora.style.opacity =
    1 - scroll / 700;


});


