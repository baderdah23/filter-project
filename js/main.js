document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".active").classList.remove("active");
    btn.classList.add("active");

    document.querySelector(".imge_container").classList =
      `imge_container ${btn.dataset.type}`;
  });
});
