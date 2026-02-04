const hamBurgerLogo = document.getElementById("ham-burger-logo");
if(hamBurgerLogo){
    hamBurgerLogo.addEventListener("click",()=>{
        const hamBurger = document.querySelector(".ham-burger");
        hamBurger.classList.toggle("none");
        const adDivSection = document.querySelector(".ad-div");
        adDivSection.classList.toggle("none")
    })
}