const sobres = document.querySelectorAll(".envelope");

const visor = document.getElementById("visorCarta");
const titulo = document.getElementById("tituloCarta");
const contenido = document.getElementById("contenidoCarta");
const cerrar = document.getElementById("cerrarCarta");

const cartas = {

    ana: `Querido Instructor.
    Me ha traído sentimiento hacer esta pagina, espero sea de su agrado y que cada una de nuestras palabras y gestos los lleve siempre consigo en su corazón. 
    Agradezco infinitamente las enseñanzas que nos ha brindado a lo largo de estos años, cada momento ameno que logramos pasar como ficha y también aquellos regaños que, para bien más que para mal, nos han formado como unos mejores aprendices. 
    De mi parte deseo que aquello que pidió al soplar las velas se le cumpla, feliz cumpleaños y gracias nuevamente por ser una grandioso instructor.

    Con cariño y respeto Ana.`,

    dayana: `Gracias por todas los momentos vividos, nunca imaginé que iba a llegar a quererlo tanto y que incluso lo iba a extrañar cuando este técnico termine, aunque me da mucha pena hablarle, le tengo un gran cariño y un profundo agradecimiento por todo lo que me ha enseñado, son aprendizajes que me voy a llevar siempre en mi alma. 
    También quiero pedirle perdón por todas las molestias y por dar tanto trabajo. Y, sobre todo, disculparme si alguna vez fui grosera, de corazón gracias por la paciencia, por creer en mí y por acompañarme en este lindo y duro proceso. 
    Gracias por creer en mi apesar de que mis planes de mejoramiento ya parecen una serie sin fin🫶🏿`,

    isa: `Gracias por no solo ser mi instructor si no un amigo más, que me lleno de muchísimas enseñanzas.`,

    annjely: `Holi profe, te agradezco por todas las veces q creíste en mi y me impulsabas a que podía hacer las cosas mejores, agradezco mucho cada momento, cada regaño, cada consejo ya que hacen parte de mi vida y que gracias a eso he logrado llegar lejos, con estas palabras te digo lo muy agradecida que estoy con tu enseñanza y consejos, en verdad muy agradecida en que usted fuera nuestro gestor, le tengo mucho apreció y adiós instructor fue un placer haber compartido este tiempo junto a usted 
    
    Con aprecio Annjely ❤`,

    nicolk: `Querido instructor, agradezco todas sus enseñanzas y motivaciones que aunque sean pequeñas han sido una marca en mi vida, y en el futuro usted será un bello recuerdo no solo de mi ámbito académico o laboral sino de mi trayecto. 
    Al finalizar nos llevamos risas y experiencias perecederas qué solo tendremos en esta etapa de vida adolescente.`

};

function abrirCarta(nombre, elemento){

    sobres.forEach(s=>s.classList.remove("open"));

    elemento.classList.add("open");

    setTimeout(()=>{

        titulo.textContent =
        nombre.charAt(0).toUpperCase() + nombre.slice(1);

        contenido.textContent = cartas[nombre];

        visor.classList.add("show");

    },700);

}

cerrar.onclick = function(){

    visor.classList.remove("show");

    sobres.forEach(s=>s.classList.remove("open"));

};

visor.onclick = function(e){

    if(e.target === visor){

        visor.classList.remove("show");

        sobres.forEach(s=>s.classList.remove("open"));

    }

};