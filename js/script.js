const roles = [
    "Desarrollador de Software",
    "Desarrollador Web",
    "Diseñador Web",
    "Desarrollador de BI",
    "Ingeniero de Datos"
];
const el = document.querySelector(".typing-text span");
if (el) {
    let i = 0, j = 0, borrar = false;
    const tick = () => {
        const palabra = roles[i];
        j = borrar ? j - 1 : j + 1;
        el.textContent = palabra.slice(0, j);
        if (!borrar && j === palabra.length) { borrar = true; return setTimeout(tick, 1300); }
        if (borrar && j === 0) { borrar = false; i = (i + 1) % roles.length; }
        setTimeout(tick, borrar ? 50 : 90);
    };
    tick();
}

const downloadCvBtn = document.getElementById("download-cv");
if (downloadCvBtn) {
    downloadCvBtn.addEventListener("click", () => {
        const link = document.createElement("a");
        link.href = "../assets/CV_Jhon_Carbajal_Profesional.pdf";
        link.download = "CV_Jhon_Carbajal_Profesional.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
}