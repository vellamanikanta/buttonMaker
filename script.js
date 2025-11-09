
let backgroundColorEle=document.getElementById("bgColorInput")
let fontColorEle = document.getElementById("fontColorInput");
let fontSizeEle = document.getElementById("fontSizeInput");
let fontWeightEle = document.getElementById("fontWeightInput");
let paddingEle= document.getElementById("paddingInput");
let borderRadiusEle = document.getElementById("borderRadiusInput");

let btnEle = document.getElementById("customButton");

function applyBtn(){
    btnEle.style.backgroundColor=backgroundColorEle.value;
    btnEle.style.color=fontColorEle.value;
    btnEle.style.fontSize=fontSizeEle.value;
    btnEle.style.fontWeight = fontWeightEle.value;
    btnEle.style.padding = paddingEle.value;
    btnEle.style.borderRadius = borderRadiusEle.value;




}




