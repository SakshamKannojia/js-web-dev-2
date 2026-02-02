
    // // Select the section with id "profile"
    // const profileSection = document.querySelector("#profile");

    // // Apply styles
    // profileSection.style.backgroundColor = "#56c1ba";
    // profileSection.style.padding = "15px";
    // profileSection.style.textAlign = "center";
 
   function highlightText() {
  let text = document.getElementsByClassName("important");

  for (let i = 0; i < text.length; i++) {
    text[i].classList.add("highlight");
    text[i].style.fontSize = "24px";
  }
}