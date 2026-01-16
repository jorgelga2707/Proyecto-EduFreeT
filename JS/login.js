
const loginCard = document.getElementById("loginCard");
const registerCard = document.getElementById("registerCard");

const goRegister = document.getElementById("goRegister");
const goLogin = document.getElementById("goLogin");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const captchaCanvas = document.getElementById("captchaCanvas");
const captchaInput = document.getElementById("captchaInput");
const reloadCaptcha = document.getElementById("reloadCaptcha");

goRegister.onclick = () => {
    loginCard.classList.add("d-none");
    registerCard.classList.remove("d-none");
};

goLogin.onclick = () => {
    registerCard.classList.add("d-none");
    loginCard.classList.remove("d-none");
};

let captchaText = "";

function generarCaptcha() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    captchaText = "";

    for (let i = 0; i < 5; i++) {
        captchaText += chars[Math.floor(Math.random() * chars.length)];
    }

    const ctx = captchaCanvas.getContext("2d");
    ctx.clearRect(0, 0, captchaCanvas.width, captchaCanvas.height);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, captchaCanvas.width, captchaCanvas.height);
    ctx.font = "28px Arial";
    ctx.fillStyle = "#0d6efd";
    ctx.fillText(captchaText, 20, 35);
}

generarCaptcha();
reloadCaptcha.onclick = generarCaptcha;

registerForm.addEventListener("submit", e => {
    e.preventDefault();

    if (regPassword.value.length < 6) {
        alert("La contraseña debe tener al menos 6 caracteres");
        return;
    }

    const user = {
        nombre: regNombre.value,
        usuario: regUsuario.value.toLowerCase(),
        email: regEmail.value.toLowerCase(),
        pass: regPassword.value,
        rol: "Estudiante",
        carrera: "",
        nivel: "Universitario",
        telefono: "",
        bio: ""
    };

    localStorage.setItem("edufreet_user", JSON.stringify(user));

    alert("Cuenta creada correctamente ✔");

    registerForm.reset();
    goLogin.click();
});

loginForm.addEventListener("submit", e => {
    e.preventDefault();

    if (captchaInput.value.toUpperCase() !== captchaText) {
        alert("Captcha incorrecto");
        captchaInput.value = "";
        generarCaptcha();
        return;
    }

    const stored = JSON.parse(localStorage.getItem("edufreet_user"));
    if (!stored) {
        alert("No hay usuarios registrados");
        return;
    }

    const input = loginUser.value.toLowerCase();

    if (
        (input === stored.usuario || input === stored.email) &&
        loginPassword.value === stored.pass
    ) {
        localStorage.setItem("login", "true");
        localStorage.setItem("edufreet_user_logged", JSON.stringify(stored));
        window.location.href = "dashboard.html";
    } else {
        alert("Credenciales incorrectas");
        generarCaptcha();
    }
});