(function initHello() {
  const el = document.getElementById("hello-text");
  if (el && !el.textContent.includes("Hello World")) {
    el.textContent = "Hello World";
  }
})();
