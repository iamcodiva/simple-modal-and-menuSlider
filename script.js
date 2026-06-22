const toggle = document.getElementById("toggle");
const open = document.getElementById("open");
const close = document.getElementById("close");
const container= document.getElementById("modal-container");

toggle.addEventListener("click", () => document.body.classList.toggle('show-nav'));
open.addEventListener('click',()=>{
container.classList.add('show-modal');
});
close.addEventListener('click',()=>{
  container.classList.remove('show-modal')
});
window.addEventListener('click',(e)=>{
  e.target==container?container.classList.remove('show-modal'):false
})