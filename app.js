//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

const botaoSortear = document.getElementById("sortear");
const resultadoElemento = document.getElementById("resultado"); 
//array vazio para armazenar os amigos
const amigos = [];

//Função para adicionar um nome ao array de amigos
function adicionarAmigo() {
  //Obter o valor do input
  const adicionar = document.getElementById("amigo").value;

  //Verificar se o input não está vazio
  if (adicionar.trim() !== "") {
    alert(`Amigo ${adicionar} adicionado com sucesso!`);
    //Adicionar o nome ao array de amigos
    amigos.push(adicionar);
    atualizarLista(); //Atualiza a lista de amigos
    document.getElementById("amigo").value = ""; //Limpa o input após adicionar
  } else {
    alert("Por favor, insira um nome.");
  }
}

//Função para atualizar a lista de amigos na tela
function atualizarLista() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = ""; //Limpa a lista atual

  amigos.forEach((amigo, index) => {
    const li = document.createElement("li");
    li.textContent = amigo;

    //Botão para remover o amigo
    const botaoRemover = document.createElement("button");
    botaoRemover.textContent = "Remover";
    botaoRemover.onclick = () => {
      amigos.splice(index, 1); //Remove o amigo do array
      atualizarLista(); //Atualiza a lista após remoção
      // Se a lista ficar vazia após remover, limpa o resultado do sorteio
      if (resultadoElemento && amigos.length === 0) { // Verifica se resultadoElemento existe
                resultadoElemento.innerHTML = "";
      }
    };

    li.appendChild(botaoRemover);
    lista.appendChild(li);
  });
}

//Função para gerar um número aleatório com base no tamanho do array de amigos
function gerarNumeroAleatorio() {
  return Math.floor(Math.random() * amigos.length);
}

//Função para sortear um amigo aleatório
function sortearAmigo() {
    //verifica se o array não está vazio.
    if (amigos.length === 0) {
        alert("Nenhum amigo cadastrado para sortear.");
        // Se o elemento resultado existe, limpa ou mostra a mensagem nele
        if (resultadoElemento) {
            resultadoElemento.innerHTML = "Nenhum amigo para sortear.";
        }
        return;
    }

    // Gera um índice aleatório:
    const indiceAleatorio = gerarNumeroAleatorio();

    // Obtem o nome sorteado:
    const amigoSorteado = amigos[indiceAleatorio];

    if (resultadoElemento) {
        resultadoElemento.innerHTML = `O amigo sorteado é: <strong>${amigoSorteado}</strong>`;
    } else {
        alert(`O amigo sorteado é: ${amigoSorteado}`);
    }
}