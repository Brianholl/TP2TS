interface IPersona<T> {
    nombre: string;
    apellido: string;
    fechaNacimiento: T;
    dni: string;
    email: string;
    presentarse(): void;
}

export default IPersona;
