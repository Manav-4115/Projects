const display=document.getElementById("display")

function appendto(input){
    display.value+=input
}
function calculate(){
try{
    display.value=eval(display.value)
}
catch(error){
    display.value="NaN"
}
}
function cleardisplay(){
    display.value="";
}