const cake = document.getElementById("cake")

if(cake){

cake.addEventListener("click",()=>{

for(let i=0;i<6;i++){

setTimeout(()=>{

confetti({
particleCount:80,
spread:120,
origin:{y:0.6}
})

},i*200)

}

setTimeout(()=>{
window.location.href="menu.html"
},1000)

})

}