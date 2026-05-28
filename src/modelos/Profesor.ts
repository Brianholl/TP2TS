import Persona from "./Persona";

class Profesor extends Persona {
    materia: string;

    constructor(
        nombre: string,
        apellido: string,
        fechaNacimiento: Date,
        dni: string,
        email: string,
        materia: string
    ) {
        super(nombre, apellido, fechaNacimiento, dni, email);
        this.materia = materia;
    }

    presentarse(): void {
        console.log(
            `Soy el profesor ${this.nombre} ${this.apellido} y dicto la materia ${this.materia}.`
        );
    }
}

export default Profesor;
