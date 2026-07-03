// ===============================
// CAKE.JS
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    const cakeSection = document.getElementById("cakeSection");
    const continueBtn = document.getElementById("continueBtn");
    const audio = document.getElementById("cakeAudio");

    // Ocultar tarjeta al inicio
    const card = document.querySelector(".message-card");

    if(card){

        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";

    }

    // Cuando aparezca el pastel
    if(cakeSection){

        setTimeout(()=>{

            // reproducir música
            if(audio){

                audio.play().catch(err=>{

                    console.log("Autoplay bloqueado");

                });

            }

            if(card){

                card.style.transition = "1s";
                card.style.opacity = "1";
                card.style.transform = "translateY(0px)";

            }

        },1200);

    }

    // Botón continuar
    if(continueBtn){

        continueBtn.addEventListener("click",()=>{

            continueBtn.innerHTML = "Cargando...";

            setTimeout(()=>{

                window.location.href="/menu";

            },1000);

        });

    }

});