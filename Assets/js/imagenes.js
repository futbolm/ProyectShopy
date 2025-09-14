const imagen_principal = document.querySelector('.ImgPrincipal'); 

const miniaturas = document.querySelectorAll('.miniatura'); 

miniaturas.forEach(miniatura => {
     miniatura.addEventListener('click', ()=>{

         //CAMBIAR EL SRC DE LA IMAGEN PRINCIPAL AL DE LA MINIATURA QUE SE LE DIO CLICK 
         imagen_principal.src=miniatura.src; 

         //SI EXISTE UNA MINIATURA ACTIVA, QUITANMOS LA CLASE 'selected-active'

         const miniaturaActiva = document.querySelector(".selected-active"); 

         if(miniaturaActiva){
             miniaturaActiva.classList.remove("selected-active"); 
         }

         //AGREGAR LA CLASE 'selected-active' A LA MINIATURA CLICKEADA PARA RESALTAR EL BORDER NEGRO
         miniatura.classList.add("selected-active"); 
     })
})

