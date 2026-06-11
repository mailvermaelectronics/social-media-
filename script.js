// FLOWERS

function createFlower(){

const flower=document.createElement("div");

flower.classList.add("flower");

flower.innerHTML="🌸";

flower.style.left=Math.random()*100+"vw";

flower.style.animationDuration=
(Math.random()*3+4)+"s";

document.getElementById("flowers")
.appendChild(flower);

setTimeout(()=>{
flower.remove();
},7000);

}

setInterval(createFlower,150);

// INTRO TO MAIN

setTimeout(()=>{

document.getElementById("intro")
.style.display="none";

document.getElementById("main")
.style.display="flex";

document.body.style.overflow="auto";

},3000);