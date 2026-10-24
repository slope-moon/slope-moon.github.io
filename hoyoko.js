const hoyoko = document.getElementById("hoyoko");
var i = 0;

function changeImage(){
    if(i>5){
        hoyoko.classList.toggle("aaaaaa");
        i=0;
    }else{
        hoyoko.classList.toggle("pushed");
        i++;
    }
}

hoyoko.addEventListener("click", changeImage);