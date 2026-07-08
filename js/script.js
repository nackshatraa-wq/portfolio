// ================================
// Loading Screen
// ================================
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if (loader) {
        loader.style.display = "none";
    }
});

// ================================
// Back to Top Button
// ================================

const topBtn = document.getElementById("topBtn");

if (topBtn) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            topBtn.style.display = "block";
        } else {
            topBtn.style.display = "none";
        }
    });

    topBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// ================================
// Sticky Navbar Shadow
// ================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.15)";
    } else {
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
    }
});




// ================================
// Scroll Reveal Animation
// ================================

const sections = document.querySelectorAll("section");

const revealSection = () => {
    const trigger = window.innerHeight * 0.85;

    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;

        if (top < trigger) {
            section.classList.add("show");
        }
    });
};

window.addEventListener("scroll", revealSection);
window.addEventListener("load", revealSection);


// ================================
// Active Navigation Link
// ================================

const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


// ================================
// Contact Form
// ================================

const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Thank you! Your message has been received.");

    form.reset();

});
/* ===========================================
   PROJECT FILTER
=========================================== */

const filterButtons = document.querySelectorAll(".project-filter button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove("active"));

        // Add active class to clicked button
        button.classList.add("active");

        const filter = button.getAttribute("data-filter");

        projectCards.forEach(card => {

            const category = card.getAttribute("data-category");

            if (filter === "all" || filter === category) {

                card.style.display = "block";

                setTimeout(() => {
                    card.style.opacity = "1";
                    card.style.transform = "scale(1)";
                }, 100);

            } else {

                card.style.opacity = "0";
                card.style.transform = "scale(.8)";

                setTimeout(() => {
                    card.style.display = "none";
                }, 300);

            }

        });

    });

});
const words = [
    "Full Stack Developer",
    "Frontend Developer",
    "React Developer",
    "Web Designer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const typing = document.getElementById("typing");

    if (!typing) return;

    const currentWord = words[wordIndex];

    if (!deleting) {
        typing.textContent = currentWord.substring(0, charIndex++);
    } else {
        typing.textContent = currentWord.substring(0, charIndex--);
    }

    let speed = deleting ? 60 : 120;

    if (!deleting && charIndex === currentWord.length + 1) {
        deleting = true;
        speed = 1500;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();
const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX+"px";

glow.style.top=e.clientY+"px";

});
const progressBar=document.getElementById("progressBar");

window.addEventListener("scroll",()=>{

const total=document.documentElement.scrollHeight-window.innerHeight;

const progress=(window.scrollY/total)*100;

progressBar.style.width=progress+"%";

});
const counters=document.querySelectorAll(".stat-card h2");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter=entry.target;

const target=parseInt(counter.innerText);

let count=0;

const speed=target/100;

const update=()=>{

count+=speed;

if(count<target){

counter.innerText=Math.ceil(count);

requestAnimationFrame(update);

}else{

counter.innerText=target+"+";

}

};

update();

observer.unobserve(counter);

}

});

});

counters.forEach(counter=>observer.observe(counter));
document.querySelectorAll(".btn,.btn2").forEach(button=>{

button.addEventListener("click",function(e){

const circle=document.createElement("span");

const diameter=100;

circle.style.width=diameter+"px";

circle.style.height=diameter+"px";

circle.style.position="absolute";

circle.style.borderRadius="50%";

circle.style.background="rgba(255,255,255,.5)";

circle.style.left=e.offsetX-50+"px";

circle.style.top=e.offsetY-50+"px";

circle.style.transform="scale(0)";

circle.style.transition=".6s";

this.appendChild(circle);

setTimeout(()=>{

circle.style.transform="scale(4)";
circle.style.opacity="0";

},10);

setTimeout(()=>{

circle.remove();

},600);

});

});
const reveals=document.querySelectorAll(".project-card,.service-card,.skill-box,.certificate-card,.info-card");

function reveal(){

reveals.forEach((card,index)=>{

const top=card.getBoundingClientRect().top;

if(top<window.innerHeight-100){

setTimeout(()=>{

card.classList.add("active");

},index*120);

}

});

}

window.addEventListener("scroll",reveal);

reveal();
window.addEventListener("scroll",()=>{

const hero=document.querySelector(".hero");

hero.style.backgroundPositionY=window.scrollY*0.4+"px";

});
// ===============================
// Pop Animation on Scroll
// ===============================

const popBoxes = document.querySelectorAll(".pop-box");

const popObserver = new IntersectionObserver((entries)=>{

    entries.forEach((entry,index)=>{

        if(entry.isIntersecting){

            setTimeout(()=>{

                entry.target.classList.add("show");

            },index*150);

        }

    });

},{
    threshold:0.2
});

popBoxes.forEach(box=>popObserver.observe(box));
const tiltCards = document.querySelectorAll(
".project-card,.service-card,.certificate-card,.info-card"
);

tiltCards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;
const y=e.clientY-rect.top;

const rotateY=((x-rect.width/2)/18);
const rotateX=((rect.height/2-y)/18);

card.style.transform=
`perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
scale(1.04)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform=
"perspective(1000px) rotateX(0) rotateY(0) scale(1)";

});

});
document.addEventListener("mousemove",(e)=>{

const dot=document.createElement("div");

dot.className="trail";

dot.style.left=e.clientX+"px";
dot.style.top=e.clientY+"px";

document.body.appendChild(dot);

setTimeout(()=>{

dot.remove();

},800);

});
const light=document.querySelector(".spotlight");

document.addEventListener("mousemove",(e)=>{

light.style.left=e.clientX+"px";
light.style.top=e.clientY+"px";

});
document.querySelectorAll(".btn,.btn2").forEach(btn=>{

btn.addEventListener("mousemove",(e)=>{

const rect=btn.getBoundingClientRect();

const x=e.clientX-rect.left-rect.width/2;

const y=e.clientY-rect.top-rect.height/2;

btn.style.transform=`translate(${x*.25}px,${y*.25}px)`;

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="translate(0,0)";

});

});
const ring=document.querySelector(".cursor-ring");

document.addEventListener("mousemove",(e)=>{

ring.style.left=e.clientX+"px";

ring.style.top=e.clientY+"px";

});
document.querySelectorAll(".skill-info span:last-child").forEach(percent=>{

let value=0;

const target=parseInt(percent.innerText);

const interval=setInterval(()=>{

value++;

percent.innerText=value+"%";

if(value>=target){

clearInterval(interval);

}

},20);

});