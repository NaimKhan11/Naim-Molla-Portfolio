// Mobile Menu
const toggle=document.getElementById('menu-toggle');
const navLinks=document.getElementById('nav-links');
toggle.addEventListener('click',()=>navLinks.classList.toggle('show'));

// Typing animation
const texts=["I'm a MERN Stack Developer","JavaScript Enthusiast","React.js & Node.js Developer","Problem Solver 💡"];
let textIndex=0,charIndex=0;
const typingEl=document.getElementById("typing");

function typeEffect(){
  if(charIndex<texts[textIndex].length){
    typingEl.textContent+=texts[textIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect,100);
  }else setTimeout(eraseEffect,1500);
}
function eraseEffect(){
  if(charIndex>0){
    typingEl.textContent=texts[textIndex].substring(0,charIndex-1);
    charIndex--;
    setTimeout(eraseEffect,50);
  }else{
    textIndex=(textIndex+1)%texts.length;
    setTimeout(typeEffect,300);
  }
}
document.addEventListener("DOMContentLoaded",typeEffect);

// Scroll animation
const animElements=document.querySelectorAll('[data-animate]');
const scrollHandler=()=>{
  const triggerBottom=window.innerHeight*0.8;
  animElements.forEach(el=>{
    const boxTop=el.getBoundingClientRect().top;
    if(boxTop<triggerBottom) el.classList.add('active');
  });
};
window.addEventListener('scroll',scrollHandler);
scrollHandler();

// Contact form
document.getElementById("contactForm").addEventListener("submit",function(e){
  e.preventDefault();
  const name=document.getElementById("name").value;
  document.getElementById("successMsg").textContent=`✨ Thanks, ${name}! I'll reach out soon.`;
  this.reset();
});
