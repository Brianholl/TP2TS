import IPersona from "../interfaces/IPersona";

class Persona implements IPersona<Date> {
    nombre: string;
    apellido: string;
    fechaNacimiento: Date;
    dni: string;
    email: string;

    constructor(
        nombre: string,
        apellido: string,
        fechaNacimiento: Date,
        dni: string,
        email: string
    ) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.fechaNacimiento = fechaNacimiento;
        this.dni = dni;
        this.email = email;
    }

    presentarse(): void {
        console.log(
            `Hola, mi nombre es ${this.nombre} ${this.apellido} y nací el ${this.fechaNacimiento.toLocaleDateString("es-AR")}.`
        );
    }
}

export default Persona;
