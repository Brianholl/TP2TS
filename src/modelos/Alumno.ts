import Persona from "./Persona";

class Alumno extends Persona {
    carrera: string;

    constructor(
        nombre: string,
        apellido: string,
        fechaNacimiento: Date,
        dni: string,
        email: string,
        carrera: string
    ) {
        super(nombre, apellido, fechaNacimiento, dni, email);
        this.carrera = carrera;
    }

    presentarse(): void {
        console.log(
            `Soy el alumno ${this.nombre} ${this.apellido} y estudio la carrera ${this.carrera}.`
        );
    }
}

export default Alumno;
