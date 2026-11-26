const push_sound1 = new Audio("sound/push01.wav");
const push_sound2 = new Audio("sound/push02.wav");
const push_sound3 = new Audio("sound/push03.wav");
push_sound1.preload = "auto";
push_sound2.preload = "auto";
push_sound3.preload = "auto";
const hoyoko = document.getElementById("hoyoko");
var i = 0;

function changeImage(){
    i++;
    if(i>30){
        i=0;
    }else if(i==16){
        push_sound3.play();
        hoyoko.classList.add("aaaaaa");
        hoyoko.classList.remove("pushed");
        hoyoko.classList.remove("default");
        var v = Math.random() * 14;
        i += Math.floor(v);
    }else if(i%2==0 && i<16){
        push_sound2.play();
        hoyoko.classList.add("pushed");
        hoyoko.classList.remove("default");
        hoyoko.classList.remove("aaaaaa");
    }else if(i%2==1 && i<16){
        push_sound1.play();
        hoyoko.classList.add("default");
        hoyoko.classList.remove("pushed");
        hoyoko.classList.remove("aaaaaa");
    }
}

hoyoko.addEventListener("click", changeImage);