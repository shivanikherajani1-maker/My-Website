// Typing Effect
const typedSpan = document.querySelector('.typed-text');
const toType = ["ADIT", "ACIT", "AI Automation", "Office Management", "Freelancing"];
let i = 0, j = 0, isErasing = false;

function typeEffect() {
    let current = toType[i];
    typedSpan.textContent = isErasing ? current.substring(0, j--) : current.substring(0, j++);
    
    if(!isErasing && j > current.length) { isErasing = true; setTimeout(typeEffect, 2000); }
    else if(isErasing && j < 0) { isErasing = false; i = (i + 1) % toType.length; setTimeout(typeEffect, 500); }
    else { setTimeout(typeEffect, isErasing ? 50 : 150); }
}

// Stats Counter
const counters = document.querySelectorAll('.stat h3');
function startCounters() {
    counters.forEach(c => {
        const target = +c.getAttribute('data-target');
        let count = 0;
        const update = () => {
            if(count < target) { count += Math.ceil(target/100); c.innerText = count; setTimeout(update, 20); }
            else c.innerText = target;
        }
        update();
    });
}

// Mobile Menu
const burger = document.getElementById('hamburger');
const menu = document.getElementById('nav-menu');
burger.onclick = () => menu.classList.toggle('active');

document.addEventListener('DOMContentLoaded', () => {
    typeEffect();
    startCounters();
});