const hamburger = document.querySelector(".hamburger")
const hidden = document.querySelector(".hidden")
const cross = document.querySelector(".cross")


hamburger.addEventListener("click",function(){
    hidden.classList.toggle("show")
    cross.style.display="flex"
    hamburger.style.display="none"
})
cross.addEventListener("click",function(){
    hidden.classList.toggle("show")
    hamburger.style.display="flex"
    cross.style.display="none"
})
