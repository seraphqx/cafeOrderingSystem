function changePage(page){
   if(page != "home"){
    window.location.href = `/pages/${page}.html`
   } else {
        window.location.href = "../index.html"

   }
}

function navcontrol(show){
if(show){
   document.getElementById("navBar").style.display = "none"
   document.body.style.padding = "20px 20px 20px 20px"
   document.getElementById("showBtnSide").style.display = "flex"
} else {
      document.getElementById("navBar").style.display = ""
   document.body.style.padding = "20px 20px 20px 219px"
   document.getElementById("showBtnSide").style.display = "none"
}
}