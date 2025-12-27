const hamburger = document.querySelector(".hamburger")
const hidden = document.querySelector(".hidden")
const cross = document.querySelector(".cross")


hamburger.addEventListener("click",function(){
    hidden.classList.add("show")
    cross.style.display="flex"
    hamburger.style.display="none"
})
cross.addEventListener("click",function(){
    hidden.classList.remove("show")
    hamburger.style.display="flex"
    cross.style.display="none"
})


function handleScreen() {
  if (window.innerWidth > 767.98) {
    // Desktop view
    hidden.classList.remove("show");
    hamburger.style.display = "none";
    cross.style.display = "none";
  } else {
    // Mobile view (default state)
    hamburger.style.display = "flex";
    cross.style.display = "none";
  }
}

window.addEventListener("resize", handleScreen);
handleScreen();