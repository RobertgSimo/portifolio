const form = document.getElementById("formContato");

form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  let valido = true;

  const nome = document.getElementById("nome");
  const data = document.getElementById("data");
  const idade = document.getElementById("idade");
  const assunto = document.getElementById("assunto");
  const mensagem = document.getElementById("mensagem");

  const motivo = document.querySelector("input[name='motivo']:checked");
  const interesses = document.querySelectorAll("input[name='interesse']:checked");

  limparErros();

  if (nome.value.trim().length < 3) {
    mostrarErro(nome, "O nome deve ter pelo menos 3 letras.");
    valido = false;
  }

  if (data.value === "") {
    mostrarErro(data, "Selecione uma data.");
    valido = false;
  }

  if (idade.value === "" || idade.value < 1 || idade.value > 120) {
    mostrarErro(idade, "Digite uma idade válida.");
    valido = false;
  }

  if (!motivo) {
    document.getElementById("erroMotivo").textContent = "Escolha um motivo.";
    valido = false;
  }

  if (interesses.length === 0) {
    document.getElementById("erroInteresse").textContent =
      "Escolha pelo menos uma área de interesse.";
    valido = false;
  }

  if (assunto.value === "") {
    mostrarErro(assunto, "Selecione um assunto.");
    valido = false;
  }

  if (mensagem.value.trim().length < 10) {
    mostrarErro(mensagem, "A mensagem deve ter pelo menos 10 caracteres.";
    valido = false;
  }

  if (valido) {
    document.getElementById("sucesso").textContent =
      "Formulário validado com sucesso! Nenhum e-mail foi enviado.";
    form.reset();
  }
});

function mostrarErro(campo, mensagem) {
  const grupo = campo.parentElement;
  const small = grupo.querySelector("small");
  small.textContent = mensagem;
}

function limparErros() {
  const erros = document.querySelectorAll("small");
  erros.forEach(function (erro) {
    erro.textContent = "";
  });

  document.getElementById("sucesso").textContent = "";
}
