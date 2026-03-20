// Atendendo ao requisito de "Construtores" usando Classes
class RegistroVenda {
    constructor(id, nome, valorVenda) {
        this.id = id;
        
        // Manipulação de strings: Deixando a primeira letra maiúscula e o resto minúsculo
        this.vendedor = nome.charAt(0).toUpperCase() + nome.slice(1).toLowerCase();
        
        this.valor = parseFloat(valorVenda);
        this.desconto = this.valor * 0.10; // 10% de desconto
        this.valorFinal = this.valor - this.desconto;
        
        // Data e hora do registro
        this.dataCadastro = new Date().toLocaleString('pt-BR');
    }
}

// Variáveis Globais
let listaVendas = [];
let geradorId = 1;

// Função auxiliar para manipulação de string (formatar dinheiro para o padrão BRL)
function formatarDinheiro(valor) {
    return `R$ ${valor.toFixed(2).replace('.', ',')}`;
}

// Manipulação de DOM para atualizar a tabela
function renderizarTabela() {
    const corpoTabela = document.getElementById('dadosTabela');
    corpoTabela.innerHTML = ''; // Limpa antes de reescrever

    listaVendas.forEach((venda, index) => {
        
    
        const numeroLinha = index + 1; 

        corpoTabela.innerHTML += `
            <tr>
                <td>${numeroLinha}</td> <td>${venda.vendedor}</td>
                <td>${formatarDinheiro(venda.valor)}</td>
                <td>${formatarDinheiro(venda.desconto)}</td>
                <td><strong>${formatarDinheiro(venda.valorFinal)}</strong></td>
                <td>${venda.dataCadastro}</td>
                <td>
                    <button class="btn-remover" onclick="removerItem(${venda.id})">Remover</button>
                </td>
            </tr>
        `;
    });
}

// Função Principal de Cadastro
function novaVenda() {
    const campoNome = document.getElementById('nomeVendedor');
    const campoValor = document.getElementById('valorVenda');

    // Manipulação de string: trim() tira os espaços em branco das pontas
    const nome = campoNome.value.trim(); 
    const valor = campoValor.value;

    // Validações exigidas no enunciado
    if (nome === "") {
        alert("O nome do vendedor não pode ficar em branco.");
        return;
    }
    
    if (valor === "" || isNaN(valor) || valor <= 0) {
        alert("Ops! Digite um valor válido para a venda.");
        return;
    }

    // Instanciando o objeto usando o Construtor
    const vendaCadastrada = new RegistroVenda(geradorId, nome, valor);

    // Método de array: push
    listaVendas.push(vendaCadastrada);
    geradorId++; // Prepara o próximo ID

    // Limpa o formulário e foca no nome
    campoNome.value = '';
    campoValor.value = '';
    campoNome.focus();

    renderizarTabela();
}

// Função: Remover um item específico
function removerItem(idBuscado) {
    // Recria a lista pegando todos, EXCETO o que tem o ID clicado
    listaVendas = listaVendas.filter(venda => venda.id !== idBuscado);
    renderizarTabela();
}

// Função: Desfazer o último cadastro
function excluirUltimo() {
    if (listaVendas.length === 0) {
        alert("A tabela já está vazia!");
        return;
    }
    
    listaVendas.pop(); // Remove o último elemento do array
    renderizarTabela();
}

// Função: Limpar Tudo
function limparRegistros() {
    if (listaVendas.length === 0) {
        alert("Não há registros para apagar.");
        return;
    }

    if (confirm("Tem certeza que deseja apagar todas as vendas? Essa ação não tem volta.")) {
        listaVendas = []; // Zera o array
        renderizarTabela();
    }
}
