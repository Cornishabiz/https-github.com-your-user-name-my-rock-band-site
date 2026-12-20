"use strict";

function getSize() {
  let w = document.documentElement.clientWidth;
  let h = document.documentElement.clientHeight;

  const selector = document.getElementById("unit-selector");
  const unit = selector ? selector.value : "px";

  if (unit === "rem" || unit === "em") {
    const baseSize = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    w = (w / baseSize).toFixed(2);
    h = (h / baseSize).toFixed(2);
  } else if (unit === "%") {
    w = ((w / window.screen.availWidth) * 100).toFixed(1);
    h = ((h / window.screen.availHeight) * 100).toFixed(1);
  }

  document.body.style.backgroundColor = "#000000";
  document.body.style.color = "#ffffff";

  document.getElementById("wh").innerHTML =
    "<h1>Width: " + w + " " + unit + "<br>Height: " + h + " " + unit + "</h1>";

  window.addEventListener("resize", getSize);
}
