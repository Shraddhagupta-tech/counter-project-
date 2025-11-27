const resbtn=document.getElementById("res");
const incbtn=document.getElementById("inc");
const decbtn=document.getElementById("dec");
count=0
resbtn.onclick=function(){
    count=0
    document.getElementById("value").textContent=count
}
incbtn.onclick=function(){
    count++
    document.getElementById("value").textContent=count
}
decbtn.onclick=function(){
    count--
    document.getElementById("value").textContent=count
}