document.addEventListener("DOMContentLoaded", () => {
    const mensaje = document.getElementById("mensajeSesion");

    if (localStorage.getItem("login") === "true") {
        mensaje.classList.remove("d-none");
        mensaje.textContent = " 👋 Bienvenido nuevamente a EduFreeT. Continúa tu aprendizaje.";
    }
});

function actualizarHorario() {
    const hoy = new Date();

    document.getElementById("horaActual").textContent = hoy.toLocaleTimeString("es-PE");

    const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
    document.getElementById("diaActual").textContent = dias[hoy.getDay()];

    const estado = document.getElementById("estadoAtencion");
    const hora = hoy.getHours();

    if (hoy.getDay() !== 0 && hora >= 9 && hora < 18) {
        estado.textContent = "Abierto";
        estado.className = "badge bg-success p-2";
    } else {
        estado.textContent = "Cerrado";
        estado.className = "badge bg-danger p-2";
    }
}

setInterval(actualizarHorario, 1000);
actualizarHorario();

const calendarDays = document.getElementById("calendarDays");
const monthDisplay = document.getElementById("monthDisplay");
let date = new Date();

function renderCalendar() {
    calendarDays.innerHTML = "";

    const year = date.getFullYear();
    const month = date.getMonth();
    const today = new Date();

    const months = ["Enero","Febrero","Marzo","Abril","Mayo","Junio",
                    "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];

    monthDisplay.textContent = `${months[month]} ${year}`;

    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        calendarDays.innerHTML += `<div class="col"></div>`;
    }

    for (let i = 1; i <= lastDate; i++) {
        const isToday =
            i === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear();

        calendarDays.innerHTML += `
            <div class="${isToday ? 'today' : ''}">
                ${i}
            </div>
        `;

    }
}

document.getElementById("prevMonth").onclick = () => {
    date.setMonth(date.getMonth() - 1);
    renderCalendar();
};

document.getElementById("nextMonth").onclick = () => {
    date.setMonth(date.getMonth() + 1);
    renderCalendar();
};

renderCalendar();

document.addEventListener("DOMContentLoaded", () => {
    const today = new Date().getDay();
    document.querySelectorAll(".horario-item").forEach(item => {
        if (parseInt(item.dataset.day) === today) {
            item.classList.add("activo");
            item.querySelector(".hoy").classList.remove("d-none");
        }
    });
});