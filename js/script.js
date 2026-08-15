alert("¡Bienvenido a Coffee House!");



const boton = document.getElementById("btnMenu");

boton.addEventListener("click", function () {

    document.getElementById("productos").scrollIntoview({
    behavior: "smooth"

}} 