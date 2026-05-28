import Persona from "./modelos/Persona";
import Profesor from "./modelos/Profesor";
import Alumno from "./modelos/Alumno";

const persona = new Persona(
    "Carlos",
    "Garcia",
    new Date("2000-01-10"),
    "30123456",
    "carlos.garcia@gmail.com"
);
console.log("Persona:");
persona.presentarse();

const profesor = new Profesor(
    "Marta",
    "Lopez",
    new Date("1990-10-20"),
    "22345678",
    "marta.lopez@gmail.com",
    "Programación Backend"
);
console.log("\nProfesor:");
profesor.presentarse();

const alumno = new Alumno(
    "Lucas",
    "Fernandez",
    new Date("2000-10-10"),
    "45678901",
    "lucas.fernandez@gmail.com",
    "Tec. Sup. en Desarrollo de Software Full Stack"
);
console.log("\nAlumno:");
alumno.presentarse();
