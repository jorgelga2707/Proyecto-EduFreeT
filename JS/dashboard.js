document.addEventListener("DOMContentLoaded", async () => {

    const user = JSON.parse(localStorage.getItem("edufreet_user_logged"));
    if (!user) return location.href = "login.html";

    saludoUsuario.textContent = `Bienvenido ${user.nombre} 🎓`;

    dashNombre.textContent = user.nombre;
    dashUsuario.textContent = user.usuario;
    dashCorreo.textContent = user.email;
    dashCarrera.textContent = user.carrera || "No definido";
    dashNivel.textContent = user.nivel;
    dashTelefono.textContent = user.telefono || "-";
    dashBio.textContent = user.bio || "-";

    const response = await fetch("./data/edufreet-data.json");
    const api = await response.json();

    let tutorias = JSON.parse(localStorage.getItem("tutorias")) || [];

    function actualizarContadores() {
        countTutorias.textContent = tutorias.length;
        countMaterias.textContent = new Set(tutorias.map(t => t.materia)).size;
        countHoras.textContent = tutorias.reduce((total, t) => total + Number(t.horas), 0);
    }

    function renderTabla() {
        tablaTutorias.innerHTML = "";
        tutorias.forEach(t => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${t.materia}</td>
                <td>${t.tutor}</td>
                <td>${t.fecha}</td>
                <td>${t.hora}</td>
                <td><span class="badge bg-success">Confirmada</span></td>
            `;
            tablaTutorias.appendChild(tr);
        });
        actualizarContadores();
        renderGraficos();
    }

    const chartMaterias = new Chart(graficoMaterias, {
        type: "bar",
        data: {
            labels: [],
            datasets: [{
                label: "Horas por materia",
                data: [],
                backgroundColor: "#0d6efd"
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });

    const chartHoras = new Chart(graficoHoras, {
        type: "doughnut",
        data: {
            labels: [],
            datasets: [{
                data: [],
                backgroundColor: [
                    "#0d6efd",
                    "#198754",
                    "#ffc107",
                    "#dc3545",
                    "#6f42c1",
                    "#20c997"
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });

    function renderGraficos() {
        const resumen = {};

        tutorias.forEach(t => {
            resumen[t.materia] = (resumen[t.materia] || 0) + Number(t.horas);
        });

        chartMaterias.data.labels = Object.keys(resumen);
        chartMaterias.data.datasets[0].data = Object.values(resumen);
        chartMaterias.update();

        chartHoras.data.labels = Object.keys(resumen);
        chartHoras.data.datasets[0].data = Object.values(resumen);
        chartHoras.update();
    }

    api.materias.forEach(m => {
        const opt = document.createElement("option");
        opt.value = m.nombre;
        opt.textContent = m.nombre;
        selectMateria.appendChild(opt);
    });

    selectMateria.addEventListener("change", () => {
        selectTutor.innerHTML = `<option value="">Seleccionar tutor</option>`;
        selectHorario.innerHTML = `<option value="">Seleccionar horario</option>`;
        selectTutor.disabled = true;
        selectHorario.disabled = true;

        api.tutores
            .filter(t => t.materia === selectMateria.value)
            .forEach(t => {
                const opt = document.createElement("option");
                opt.value = t.nombre;
                opt.textContent = t.nombre;
                selectTutor.appendChild(opt);
            });

        if (selectTutor.options.length > 1) {
            selectTutor.disabled = false;
        }
    });

    selectTutor.addEventListener("change", () => {
        selectHorario.innerHTML = `<option value="">Seleccionar horario</option>`;

        const tutor = api.tutores.find(t =>
            t.nombre === selectTutor.value &&
            t.materia === selectMateria.value
        );

        if (!tutor) {
            selectHorario.disabled = true;
            return;
        }

        tutor.horarios.forEach(h => {
            const ocupado = tutorias.some(t =>
                t.tutor === tutor.nombre &&
                t.materia === tutor.materia &&
                t.hora === h
            );

            const opt = document.createElement("option");
            opt.value = h;
            opt.textContent = ocupado ? `${h} (Ocupado)` : h;
            opt.disabled = ocupado;
            selectHorario.appendChild(opt);
        });

        selectHorario.disabled = false;
    });

    btnBuscarTutor.addEventListener("click", () => {
        if (!selectMateria.value || !selectTutor.value || !selectHorario.value || !selectFecha.value) {
            alert("Seleccione materia, tutor, horario y fecha");
            return;
        }

        const materiaInfo = api.materias.find(m => m.nombre === selectMateria.value);

        const existe = tutorias.some(t =>
            t.materia === selectMateria.value &&
            t.tutor === selectTutor.value &&
            t.hora === selectHorario.value
        );

        if (existe) {
            alert("Este horario ya está ocupado");
            return;
        }

        tutorias.push({
            materia: materiaInfo.nombre,
            tutor: selectTutor.value,
            fecha: selectFecha.value,
            hora: selectHorario.value,
            horas: materiaInfo.horas
        });

        localStorage.setItem("tutorias", JSON.stringify(tutorias));
        renderTabla();
    });

    btnEliminarTutor.addEventListener("click", () => {
        if (tutorias.length === 0) return;

        tutorias.pop();
        localStorage.setItem("tutorias", JSON.stringify(tutorias));
        renderTabla();
    });

    renderTabla();
});