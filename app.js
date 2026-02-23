function calculaEdad(fechaNacimiento) {
    var nacimiento = new Date(fechaNacimiento);
    var fechaHoy = new Date();
    var edad = fechaHoy.getFullYear() - nacimiento.getFullYear();
    var mesActual = fechaHoy.getMonth();
    var diaActual = fechaHoy.getDay();
    var mesNacimiento = nacimiento.getMonth();
    var diaNacimiento = nacimiento.getDay();
    if (mesActual < mesNacimiento) {
        edad--;
    }
    return edad;
}
var edad = calculaEdad("1978-03-25");
console.log("Se calcul\u00F3 la edad de ".concat(edad, " a\u00F1os"));
