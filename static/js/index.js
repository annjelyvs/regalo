const texto =

"Hoy queremos celebrar a una persona muy especial.\n\nGracias por compartir con nosotros tu conocimiento, tu paciencia y por hacer que aprender programación fuera una experiencia inolvidable.\n\nPreparamos esta pequeña sorpresa con muchísimo cariño... ❤️";

const typing = document.getElementById("typing");

let i = 0;

function escribir(){

    if(i < texto.length){

        typing.innerHTML += texto.charAt(i);

        i++;

        setTimeout(escribir,35);

    }else{

        setTimeout(cambiarPantalla,2500);

    }

}

function cambiarPantalla(){

    document.getElementById("intro").classList.add("fade");

    setTimeout(()=>{

        document.getElementById("intro").style.display="none";

        const cake=document.getElementById("cakeSection");

        cake.style.display="flex";

        // Cargar el HTML del pastel
        fetch("/static/components/cake.html")
        .then(res=>res.text())
        .then(html=>{

            cake.innerHTML=html;

            // Cargar cake.js después de insertar el HTML
            const script=document.createElement("script");

            script.src="/static/js/cake.js";

            document.body.appendChild(script);

        });

    },1500);

}

window.onload=()=>{

    escribir();

}