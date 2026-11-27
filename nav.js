function showSidebar() {
    const sidebar = document.querySelector(".sidebar");
    if (sidebar) sidebar.style.display = "flex";
}

function hideSidebar() {
    const sidebar = document.querySelector(".sidebar");
    if (sidebar) sidebar.style.display = "none";
}

const displayImg = document.getElementById("img-default");
if (displayImg) {
    const defaultSrc = displayImg.dataset.default;
    document.querySelectorAll(".btns .btn").forEach(btn => {
        const show = () => { displayImg.src = btn.dataset.img; };
        const reset = () => { displayImg.src = defaultSrc; };
        btn.addEventListener("mouseenter", show);
        btn.addEventListener("focus", show);
        btn.addEventListener("mouseleave", reset);
        btn.addEventListener("blur", reset);
    });
}

const modeBtn = document.getElementById("modeBtn");

function updateIcon() {
    const isDark = document.body.classList.contains("dark");
    modeBtn.innerHTML = isDark
        ? '<i class="fa-solid fa-sun"></i>'    
        : '<i class="fa-solid fa-moon"></i>';  
}

function toggleMode() {
    const isDark = document.body.classList.toggle("dark");
    localStorage.setItem("mode", isDark ? "dark" : "light");
    updateIcon();
}

if (localStorage.getItem("mode") === "dark") document.body.classList.add("dark");
updateIcon();