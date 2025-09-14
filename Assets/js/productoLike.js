const likes = document.querySelectorAll('.Like'); 
const nextLike= document.getElementById('arrowNexteLike'); 
const prebLike=document.getElementById('ArrowPreveLike'); 

let likeActual=0; 
let likeVisibles=4;

function ActualizarLikesVisibles(){
    if(window.innerWidth<768){
        likeVisibles=1; 
    }else{
        likeVisibles=4; 
    }


    mostrarLikes(); 
}

function mostrarLikes(){
    likes.forEach((like,index)=>{
        if(index>=likeActual && index<likeActual + likeVisibles){
            like.style.display='block'; 
        }else{
            like.style.display='none'; 
        }
    })
}


function avanzarLike(){
    if(likeActual<likes.length - likeVisibles){
        likeActual++; 
        mostrarLikes(); 
    }
}

function retrocederLike(){
    if(likeActual>0){
        likeActual--;
        mostrarLikes();  
    }
}

nextLike.addEventListener('click',avanzarLike); 
prebLike.addEventListener('click',retrocederLike); 


window.addEventListener('resize',ActualizarLikesVisibles);
ActualizarLikesVisibles(); 