const scroll = document.getElementById("go");
scroll.addEventListener("click", function (e) {
  e.preventDefault();
  document.getElementById("section2").scrollIntoView({
    behavior: "smooth",
  });
});

const scroll2 = document.getElementById("went");
scroll2.addEventListener("click", function (e) {
  e.preventDefault();
  document.getElementById("section3").scrollIntoView({
    behavior: "smooth",
  });
});

const scroll3 = document.getElementById("goed");
scroll3.addEventListener("click", function (e) {
  e.preventDefault();
  document.getElementById("section4").scrollIntoView({
    behavior: "smooth",
  });
});

const scroll4 = document.getElementById("gone");
scroll4.addEventListener("click", function (e) {
  e.preventDefault();
  document.getElementById("section5").scrollIntoView({
    behavior: "smooth",
  });
});
