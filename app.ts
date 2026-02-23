function calculaEdad(fechaNacimiento:string) {
    const nacimiento = new Date(fechaNacimiento);
    const fechaHoy = new Date();

    let edad = fechaHoy.getFullYear() - nacimiento.getFullYear();

    const mesActual = fechaHoy.getMonth();
    const diaActual = fechaHoy.getDay();
    const mesNacimiento = nacimiento.getMonth();
    const diaNacimiento = nacimiento.getDay();

    if(mesActual < mesNacimiento) {
        edad--;
    }
    
    return edad;
        
}

const edad = calculaEdad("1978-03-25");
console.log(`Se calculó la edad de ${edad} años`);

