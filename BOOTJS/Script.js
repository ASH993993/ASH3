
document.querySelectorAll(".portfolio-img").forEach(img => {
  img.addEventListener("click", function(e) {
    e.preventDefault(); 
    let src = this.getAttribute("src"); 
    document.getElementById("modalImage").setAttribute("src", src); 
  });
});
