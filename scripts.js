const API_URL = "https://crudcrud.com/api/a488092f627c4d8f93935e36b984c58d/clientes";

const form = document.getElementById("clienteForm");
const nomeInput = document.getElementById("nome");
const emailInput = document.getElementById("email");
const listaClientes = document.getElementById("listaClientes");

// Carregar clientes ao abrir a página
document.addEventListener("DOMContentLoaded", listarClientes);

// Evento de envio do formulário
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const nome = nomeInput.value.trim();
  const email = emailInput.value.trim();

  if (!nome || !email) {
    alert("Preencha nome e e-mail.");
    return;
  }

  const novoCliente = {
    nome,
    email
  };

  try {
    const resposta = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(novoCliente)
    });

    if (!resposta.ok) {
      throw new Error("Erro ao cadastrar cliente.");
    }

    form.reset();
    listarClientes();
  } catch (erro) {
    console.error("Erro no cadastro:", erro);
    alert("Não foi possível cadastrar o cliente.");
  }
});

// Função para listar clientes
async function listarClientes() {
  listaClientes.innerHTML = "<li>Carregando clientes...</li>";

  try {
    const resposta = await fetch(API_URL);

    if (!resposta.ok) {
      throw new Error("Erro ao buscar clientes.");
    }

    const clientes = await resposta.json();

    listaClientes.innerHTML = "";

    if (clientes.length === 0) {
      listaClientes.innerHTML = "<li>Nenhum cliente cadastrado.</li>";
      return;
    }

    clientes.forEach((cliente) => {
      const li = document.createElement("li");
      li.classList.add("cliente-item");

      li.innerHTML = `
        <div class="cliente-info">
          <strong>${cliente.nome}</strong>
          <span>${cliente.email}</span>
        </div>
        <button class="btn-excluir" data-id="${cliente._id}">Excluir</button>
      `;

      listaClientes.appendChild(li);
    });

    const botoesExcluir = document.querySelectorAll(".btn-excluir");
    botoesExcluir.forEach((botao) => {
      botao.addEventListener("click", () => {
        excluirCliente(botao.dataset.id);
      });
    });
  } catch (erro) {
    console.error("Erro ao listar clientes:", erro);
    listaClientes.innerHTML = "<li>Erro ao carregar clientes.</li>";
  }
}

// Função para excluir cliente
async function excluirCliente(id) {
  try {
    const resposta = await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    if (!resposta.ok) {
      throw new Error("Erro ao excluir cliente.");
    }

    listarClientes();
  } catch (erro) {
    console.error("Erro ao excluir:", erro);
    alert("Não foi possível excluir o cliente.");
  }
}