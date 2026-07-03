function abrir(elemento){

    document.querySelectorAll(".polaroid").forEach(p=>{

        if(p !== elemento){

            p.classList.remove("active");

        }

    });

    elemento.classList.add("active");

}

/* cerrar si toca afuera */
document.addEventListener("click",(e)=>{

    if(!e.target.closest(".polaroid")){

        document.querySelectorAll(".polaroid").forEach(p=>{

            p.classList.remove("active");

        });

    }

});