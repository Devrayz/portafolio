const { format } = require("path");

const readline = require("readline-sync");
require("fs");

let dataUsers = {};
function agregarUsuario() {
  console.log("Agregar Usuario");
  let ID = readline.question("Ingrese el NIT o CC del usuario: ");
  let NAME = readline.question("Ingrese el NOMBRE del usuario: ");
  let EMAIL = readline.question("Ingrese el EMAIL del usuario: ");
  let PASSWORD = readline.question("Ingrese el PASSWORD del usuario: ");

  dataUsers[ID] = {
    name: NAME,
    email: EMAIL,
    password: PASSWORD,
  };
  listarUsuarios();
}
function actualizarUsuario() {
  console.log("Actualizar Usuario");

  let userModify = readline.question(
    "Ingrese el ID del usuario que quiera actualizar: "
  );

  if (dataUsers[userModify]) {
    let NAME = readline.question("Ingrese el NOMBRE del usuario: ");
    let EMAIL = readline.question("Ingrese el EMAIL del usuario: ");
    let PASSWORD = readline.question("Ingrese el PASSWORD del usuario: ");
    dataUsers[userModify] = {
      name: NAME,
      email: EMAIL,
      password: PASSWORD,
    };
    listarUsuarios();
  } else {
    console.log("ESTE USUARIO NO SE ENCONTRO");
  }
}
function eliminarUsuario() {
  console.log("Eliminar Usuario");
  let userDelete = readline.question("Ingrese el ID del usuario: ");

  if (dataUsers[userDelete]) {
    delete dataUsers[userDelete];
    console.log("USUARIO ELIMINADO CON EXITO");
    listarUsuarios();
  } else {
    console.log("NO SE ENCONTRO ESTE USUARIO");
  }
}
function listarUsuarios() {
  console.log("LISTA DE USUARIOS");
  const userIDs = Object.keys(dataUsers);
  for (let i = 0; i < userIDs.length; i++) {
    const id = userIDs[i];
    const user = dataUsers[id];
    console.log(
      `ID: ${id}, NAME: ${user.name},EMAIL: ${user.email}, PASSWORD: ${user.password}`
    );
  }
}

function menu() {
  while (true) {
    console.log("1. Agregar Usuario");
    console.log("2. Actualizar Usuario");
    console.log("3. Eliminar Usuario");
    console.log("4. Listar Usuarios");
    console.log("5. Salir");
    let opcion = readline.question("Ingrese una opcion");
    if (opcion === "1") {
      agregarUsuario();
    }
    if (opcion === "2") {
      actualizarUsuario();
    }
    if (opcion === "3") {
      eliminarUsuario();
    }
    if (opcion === "4") {
      listarUsuarios();
    }
    if (opcion === "5") {
      console.log("Saliendo del programa");
      break;
    }
  }
}

function main() {
  menu();
}
main();
