//CONTADOR 
//OBTENER LOS ELEMENTOS 
const contador = document.getElementById('contador'); 
const botonDecrementar = document.getElementById('decrementar');
const botonIncrementar = document.getElementById('incrementar');

//FUNCION PARA ACTUALIZAR EL CONTADOR 
function actualizarContador(){
    //ASIGNAR EL VALOR ACTUALIZADO AL INPUT

    contador.value = valorContador; 

}

//VALOR INCICIAL 
let valorContador = 1; 

// EVENTO PARA DECREMENTAR 
botonDecrementar.addEventListener('click',()=>{
    if(valorContador > 1){ //CONDICION DE SI EL VALOR DEL CONTADOR(CANTIDAD) ES MAYOR A 1
        valorContador--; //RESTANDO 1 
         actualizarContador(); 
    }
})


botonIncrementar.addEventListener('click',()=>{
            
    valorContador++; //SUMANDO 1 
    actualizarContador(); 
            
})


document.getElementById('producto-form').addEventListener('submit', function(event) {
    event.preventDefault(); // evita que recargue la página siempre

    const cantidad = document.querySelector('input[name="contador"]'); 

    if (!cantidad || cantidad.value <= 0) {
        Swal.fire({
            title: 'Error!',
            text: 'Agregue al menos una cantidad al carrito',
            icon: 'error',
            confirmButtonText: 'Ok'
        });
        return;
    } else {
        Swal.fire({
            title: 'Agregado al carrito!',
            text: 'Producto agregado exitosamente',
            icon: 'success',
            confirmButtonText: 'Ok Genial'
        });
    }
});
