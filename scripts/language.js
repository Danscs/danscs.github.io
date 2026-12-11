
window.onload=function(){
checkpop();
checklang();
}

    function checkpop(){
    const popup = document.getElementById("languagepopup");

      if (popup != null) {
      if(localStorage.getItem("hideAlert") === "true") {
      popup.style.display = "none";
    } 
    else {
       setTimeout(function(){
            const popup = document.getElementById("languagepopup");
            popup.style.opacity = "1";
},1000); // 1000ms = 1 second
    }
            }
}
    function checklang(){
    if(localStorage.getItem("language") === "ENG") {
            SetEng();
    } 
    else {
       SetEsp();
    }
}

    function validar(){
    localStorage.setItem('hideAlert', true);
    const popup = document.getElementById("languagepopup");
    popup.style.display = "none";

}
     function SetEsp(){
    var i, alltext, showntext;
    alltext = document.getElementsByClassName("eng");
localStorage.setItem('language', "ESP");
  for (i = 0; i < alltext.length; i++) {
    alltext[i].style.display = "none";
  }
  showntext= document.getElementsByClassName("esp");
  for (i = 0; i < showntext.length; i++) {
    showntext[i].style.display = "initial";
  }
 
document.getElementById("ESP1").checked = true;
document.getElementById("ESP2").checked = true;
}
     function SetEng(){
    var i, alltext, showntext;
    localStorage.setItem('language', "ENG");
    alltext = document.getElementsByClassName("esp");
  for (i = 0; i < alltext.length; i++) {
    alltext[i].style.display = "none";
  }
  showntext= document.getElementsByClassName("eng");
  for (i = 0; i < showntext.length; i++) {
    showntext[i].style.display = "initial";
  }
document.getElementById("ENG1").checked = true;
document.getElementById("ENG2").checked = true;
}
