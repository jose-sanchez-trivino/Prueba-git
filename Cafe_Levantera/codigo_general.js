

function login_empleados(){
    let contrasena= prompt("introduce la clave de empleado");
    
    if(contrasena == "nombre"){
        window.location.href = "Empleados.html"
    }
    else{
        window.alert("no es la contraseña correcta")
    }

}
//va a ser para guardar los datos que se introduzcan al form en un formato básico pero va a estar vacío de momento
function DescargaDocumento(){

}
