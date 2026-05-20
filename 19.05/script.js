const btnmenu=document.querySelector('.btn-menu');
const menu= document. querySelector(".menu");

btnmenu.addEventListener("click",()=> {
    menu.classList.toggle("menu-active");
    btnmenu.classList.toggle("menu-active");
    
    const expanded =
    btnmenu.getAttribute("aria-expanded") === "true";
    btnmenu.setAttribute("aria-expanded", !expanded);
});