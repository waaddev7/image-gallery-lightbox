var h2s =document.querySelector("h2")
h2s.value
console.log(h2s)
var h2sd=document.getElementsByClassName("item")
console.log(h2sd)
var h2ss=document.getElementsByName("gender")
console.log(h2ss)
h2s.addEventListener( "click" , function(){alert("hello")})


var divs= document.getElementById("demo")
divs.addEventListener("click", function() {
  divs.style.backgroundColor="red"
})


document.addEventListener("click", function(e) {
// console.log(e.target)
})


document.addEventListener("mousemove",function(){

var r =Math.random()*255
var g =Math.random()*255
var b =Math.random()*255
document.body.style.background= `rgb(${r},${g},${b})`
})