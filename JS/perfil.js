document.addEventListener("DOMContentLoaded", () => {

    const user = JSON.parse(localStorage.getItem("edufreet_user_logged"));
    if (!user) return;

    perfilUsuario.value = user.usuario;
    perfilNombre.value = user.nombre;
    perfilCorreo.value = user.email;
    perfilCarrera.value = user.carrera;
    perfilNivel.value = user.nivel;
    perfilTelefono.value = user.telefono;
    perfilBio.value = user.bio;

    perfilForm.addEventListener("submit", e => {
        e.preventDefault();

        user.nombre = perfilNombre.value;
        user.email = perfilCorreo.value;
        user.carrera = perfilCarrera.value;
        user.nivel = perfilNivel.value;
        user.telefono = perfilTelefono.value;
        user.bio = perfilBio.value;

        if (perfilClave.value.trim()) user.pass = perfilClave.value;

        localStorage.setItem("edufreet_user_logged", JSON.stringify(user));
        localStorage.setItem("edufreet_user", JSON.stringify(user));

        alert("Perfil actualizado correctamente ✔");
        location.href = "dashboard.html";
    });
});