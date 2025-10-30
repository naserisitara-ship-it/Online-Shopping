const bars = document.getElementById("bars");
   const ul= document.getElementById("ul");
   bars.addEventListener("click",()=>{
    ul.classList.add("showUL");
})
 const xmark= document.getElementById(xmark);
 bars.addEventListener("click",()=>{
    ul.classList.add("showUL");
    xmark.classList.add("showX");
 })

  xmark.addEventListener("click",()=>{
    ul.classList.remove("showUL");
    xmark.classList.remove("showX");
 })
