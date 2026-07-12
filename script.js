// Smooth scroll button
function scrollToSection(){
  document.getElementById("projects").scrollIntoView({behavior:"smooth"});
}

// Typing effect (VERY IMPRESSIVE)
let text = "Jaya Sri";
let i = 0;

function typing(){
  if(i < text.length){
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typing,150);
  }
}
typing();