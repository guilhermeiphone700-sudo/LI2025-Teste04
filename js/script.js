//ficheiro de script


// selecionar o form 
const formulario = document.querySelector('.needs-validation');

// event para quando form for enviado 
formulario.addEventListener('submit', function (event) {

  // se n for válido:
  if (!formulario.checkValidity()) {
    event.preventDefault(); 
    event.stopPropagation(); 
  }

  //adiciona a classe bootstrap para dar feedback
  formulario.classList.add('was-validated');
});