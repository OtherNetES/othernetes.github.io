// Para activarlo, cambiar "enabled" a true en maintenance.json.
// Para desactivarlo, vuelve a cambiarlo a false.
(async function () {
    const paginaMantenimiento = "paginas/mantenimiento.html";
    if (location.protocol==="file:") return;

    if (window.location.pathname.endsWith("/" + paginaMantenimiento) ||
        window.location.pathname === paginaMantenimiento) {
        return;
    }

    try {
        const respuesta = await fetch("./datos/maintenance.json?ts=" + Date.now(), {
            cache: "no-store"
        });

        if (!respuesta.ok) return;

        const config = await respuesta.json();

        if (config.enabled === true) {
            window.location.replace(paginaMantenimiento);
        }
    } catch (error) {
        // Si el archivo no está disponible, la web normal sigue funcionando.
        console.warn("No se pudo comprobar el modo mantenimiento.", error);
    }
})();
