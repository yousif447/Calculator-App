function clickToAdd(symbol){
    document.getElementById("p").innerText += symbol.innerText;
}

function clickToResult(){
    if(document.getElementById("p").innerText.length==0){
        document.getElementById("p").innerText = "0";
    }else{
        let x = document.getElementById("p").innerText;
        document.getElementById("p").innerText = Function("return " + x)();
    }
}

function clickToClear(){
    document.getElementById("p").innerText = "";
}
let x;
function removeLast(){
    let x = document.getElementById("p").innerText;
    document.getElementById("p").innerText = x.substring(0, x.length-1);
}