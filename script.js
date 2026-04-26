function mostrarArchivos() {
    const input = document.getElementById('fileInput');
    const lista = document.getElementById('listaArchivos');

    lista.innerHTML = "";

    for (let i = 0; i < input.files.length; i++) {
        let li = document.createElement('li');
        li.textContent = input.files[i].name;
        lista.appendChild(li);
    }
}
