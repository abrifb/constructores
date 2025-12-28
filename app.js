/*************************
 * CLASE CRONÓMETRO
 *************************/
class Cronometro {
    constructor() {
        this.minutos = 0;
        this.segundos = 0;
    }

    mostrar() {
        this.segundos++;

        if (this.segundos === 60) {
            this.segundos = 0;
            this.minutos++;
        }

        return `${this.minutos} min : ${this.segundos} seg`;
    }

    reiniciar() {
        this.minutos = 0;
        this.segundos = 0;
        return "0 min : 0 seg";
    }
}

// Objeto Cronómetro
const cronometro = new Cronometro();

// Funciones botones cronómetro
function mostrarTiempo() {
    document.getElementById("tiempo").textContent =
        cronometro.mostrar();
}

function reiniciarCronometro() {
    document.getElementById("tiempo").textContent =
        cronometro.reiniciar();
}

/*************************
 * CLASE SUMATORIA
 *************************/
class Sumatoria {
    constructor(base) {
        this.base = base;
        this.contador = base;
        this.suma = base;

        this.mostrar(`Número base inicial: ${this.base}`);
    }

    sumar() {
        this.mostrar(`Valor actual: ${this.suma}`);

        this.contador++;
        this.suma += this.contador;

        this.mostrar(`Se suma ${this.contador} → Total: ${this.suma}`);
    }

    mostrar(texto) {
        const div = document.getElementById("resultadoSumatoria");
        const p = document.createElement("p");
        p.textContent = texto;
        div.appendChild(p);
    }
}

// Objeto Sumatoria con número aleatorio 1–10
const numeroAleatorio = Math.floor(Math.random() * 10) + 1;
const sumatoria = new Sumatoria(numeroAleatorio);

// Función botón sumatoria
function ejecutarSumatoria() {
    sumatoria.sumar();
}
