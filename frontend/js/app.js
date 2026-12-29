document.addEventListener("DOMContentLoaded", () => {
    const startBtn = document.querySelector(".start-btn");

    if (startBtn) {
        startBtn.addEventListener("click", () => {
            window.location.href = "analysis.html";
        });
    }
});