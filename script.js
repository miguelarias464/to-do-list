function agregar(){

  let tarea = document.getElementById("tarea");

  if(tarea.value == "") return;

  let li = document.createElement("li");

  li.innerHTML = `
    ${tarea.value}

    <button onclick="chulo(this)">✔</button>

    <button onclick="borrar(this)">X</button>
  `;

  document.getElementById("lista").appendChild(li);

  tarea.value = "";
}

function borrar(boton){
  boton.parentElement.remove();
}

function chulo(boton){
  boton.parentElement.style.textDecoration = "line-through";
}