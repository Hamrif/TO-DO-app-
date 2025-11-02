

let addbtn =document.querySelector("#addBtn");
let inputTxt=document.querySelector("input");
let ul =document.querySelector("ul");

addbtn.addEventListener("click",function(){
    let item=document.createElement("div");
    let activity=document.createElement("div");
    activity.innerText=inputTxt.value;
    activity.classList.add("activitydiv");
    item.appendChild(activity); 


    let red=Math.floor(Math.random()*185);
    let green=Math.floor(Math.random()*185);
    let blue=Math.floor(Math.random()*185);
    let randCol=`rgb(${red},${green},${blue})`;
    item.classList.add("task");
    item.style.backgroundColor=randCol;
    ul.appendChild(item);


    let delButton=document.createElement("button");
    delButton.classList.add("taskBtn","taskPadding");
    delButton.innerText="Done";
    item.appendChild(delButton);

    inputTxt.value="";
})

ul.addEventListener( "click",function(event){
    if (event.target.nodeName=="BUTTON"){
        let par=event.target.parentElement;
        par.remove();
       console.log("deleted");
    }
})