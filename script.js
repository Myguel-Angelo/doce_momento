// Dados dos produtos
var produtos = {
  cafes: [
    { id: 1, nome: 'Expresso', descricao: 'Cafe puro e encorpado', preco: 6.00, imagem: 'expresso.jpg' },
    { id: 2, nome: 'Cappuccino', descricao: 'Cafe com leite vaporizado e espuma', preco: 9.00, imagem: 'cappuccino.jpg' },
    { id: 3, nome: 'Latte', descricao: 'Cafe com muito leite cremoso', preco: 10.00, imagem: 'latte.jpg' },
    { id: 4, nome: 'Mocha', descricao: 'Cafe com chocolate e chantilly', preco: 12.00, imagem: 'mocha.jpg' },
    { id: 5, nome: 'Macchiato', descricao: 'Expresso com toque de leite', preco: 7.50, imagem: 'macchiato.jpg' },
    { id: 6, nome: 'Cafe Gelado', descricao: 'Cafe frio refrescante', preco: 8.00, imagem: 'gelado.jpeg' }
  ],
  bebidas: [
    { id: 7, nome: 'Chocolate Quente', descricao: 'Chocolate cremoso e reconfortante', preco: 10.00, imagem: 'chocolate-quente.jfif' },
    { id: 8, nome: 'Cha Verde', descricao: 'Cha natural e revigorante', preco: 6.00, imagem: 'cha-verde.jfif' },
    { id: 9, nome: 'Suco Natural', descricao: 'Laranja, limao ou abacaxi', preco: 8.00, imagem: 'suco-natural.jfif' },
    { id: 10, nome: 'Smoothie', descricao: 'Frutas batidas com iogurte', preco: 14.00, imagem: 'smoothie.jpg' },
    { id: 11, nome: 'Limonada Suica', descricao: 'Limao batido com leite condensado', preco: 9.00, imagem: 'limonada-suica.jpg' }
  ],
  doces: [
    { id: 12, nome: 'Bolo de Chocolate', descricao: 'Fatia generosa com cobertura', preco: 14.00, imagem: 'bolo-chocolate.jpg' },
    { id: 13, nome: 'Cheesecake', descricao: 'Classico com calda de frutas', preco: 16.00, imagem: 'cheesecake.jpg' },
    { id: 14, nome: 'Brownie', descricao: 'Chocolate intenso com nozes', preco: 10.00, imagem: 'brownie.jfif' },
    { id: 15, nome: 'Torta de Limao', descricao: 'Massa crocante e recheio cremoso', preco: 12.00, imagem: 'torta-limao.jpg' },
    { id: 16, nome: 'Cookie', descricao: 'Cookies artesanais', preco: 6.00, imagem: 'cookies.jpg' },
    { id: 17, nome: 'Pudim', descricao: 'Tradicional com calda de caramelo', preco: 9.00, imagem: 'pudim.jpg' }
  ],
  salgados: [
    { id: 18, nome: 'Pao de Queijo', descricao: 'Quentinho e macio (3 unidades)', preco: 8.00, imagem: 'pao-de-queijo.jpg' },
    { id: 19, nome: 'Croissant', descricao: 'Folhado amanteigado', preco: 9.00, imagem: 'croissant.jfif' },
    { id: 20, nome: 'Sanduiche Natural', descricao: 'Frango, salada e maionese', preco: 14.00, imagem: 'sanduiche-natural.jpg' },
    { id: 21, nome: 'Quiche', descricao: 'Lorraine ou espinafre', preco: 12.00, imagem: 'quiche.jpg' },
    { id: 22, nome: 'Torrada', descricao: 'Com manteiga e geleia', preco: 7.00, imagem: 'torrada.jpg' },
    { id: 23, nome: 'Empada', descricao: 'Frango ou palmito (2 unidades)', preco: 10.00, imagem: 'empada.jpg' }
  ]
};

var carrinho = [];
var produtoSelecionado = null;
var numPessoas = 1;
var numeroPedido = 0;

function navegarPara(telaId) {
  var telas = document.querySelectorAll('.tela');
  for (var i = 0; i < telas.length; i++) {
    telas[i].classList.remove('ativa');
  }
  
  var telaAlvo = document.getElementById(telaId);
  if (telaAlvo) {
    telaAlvo.classList.add('ativa');
  }
  
  if (telaId === 'tela-carrinho') {
    renderizarCarrinho();
  } else if (telaId === 'tela-pagamento') {
    atualizarTelaPagamento();
  }
  
  atualizarContadores();
}

// Categorias e produtos
function selecionarCategoria(categoria) {
  var titulos = {
    cafes: 'Cafes',
    bebidas: 'Bebidas',
    doces: 'Doces',
    salgados: 'Salgados'
  };
  
  document.getElementById('titulo-categoria').textContent = titulos[categoria];
  renderizarProdutos(categoria);
  navegarPara('tela-produtos');
}

function renderizarProdutos(categoria) {
  var grid = document.getElementById('produtos-grid');
  var listaProdutos = produtos[categoria];
  var html = '';

  var iconesCategorias = {
    cafes: 'coffee',
    bebidas: 'cup-soda',
    doces: 'cake',
    salgados: 'croissant'
  };

  for (var i = 0; i < listaProdutos.length; i++) {
    var produto = listaProdutos[i];
    html += '<div class="produto-card">';
    html += '<img src="./images/' + produto.imagem + '" alt="' + produto.nome + '" class="produto-imagem">';
    html += '<div class="produto-info">';
    html += '<h3>' + produto.nome + '</h3>';
    html += '<p>' + produto.descricao + '</p>';
    html += '</div>';
    html += '<div class="produto-preco">R$ ' + produto.preco.toFixed(2).replace('.', ',') + '</div>';
    html += '<button class="btn-ver-opcoes" onclick="abrirModal(' + produto.id + ', \'' + categoria + '\')">Ver Opcoes</button>';
    html += '</div>';
  }

  grid.innerHTML = html;
  lucide.createIcons();
}

// Modal de customizacao
function abrirModal(produtoId, categoria) {
  var listaProdutos = produtos[categoria];
  var produto = null;
  
  for (var i = 0; i < listaProdutos.length; i++) {
    if (listaProdutos[i].id === produtoId) {
      produto = listaProdutos[i];
      break;
    }
  }
  
  if (!produto) return;

  produtoSelecionado = {
    id: produto.id,
    nome: produto.nome,
    descricao: produto.descricao,
    preco: produto.preco,
    categoria: categoria
  };

  var iconesCategorias = {
    cafes: 'coffee',
    bebidas: 'cup-soda',
    doces: 'cake',
    salgados: 'croissant'
  };

  var infoHtml = '<i data-lucide="' + iconesCategorias[categoria] + '" class="modal-produto-icon"></i>';
  infoHtml += '<h3>' + produto.nome + '</h3>';
  infoHtml += '<p style="color: var(--cor-texto-claro);">' + produto.descricao + '</p>';
  document.getElementById('modal-produto-info').innerHTML = infoHtml;
  lucide.createIcons();
  
  // Reset opcoes
  document.querySelector('input[name="tamanho"][value="P"]').checked = true;
  var checkboxes = document.querySelectorAll('input[name="extra"]');
  for (var j = 0; j < checkboxes.length; j++) {
    checkboxes[j].checked = false;
  }
  
  atualizarPrecoModal();
  document.getElementById('modal-customizacao').classList.add('ativo');
}

function fecharModal() {
  document.getElementById('modal-customizacao').classList.remove('ativo');
  produtoSelecionado = null;
}

function atualizarPrecoModal() {
  if (!produtoSelecionado) return;
  
  var preco = produtoSelecionado.preco;
  
  var tamanhoSelecionado = document.querySelector('input[name="tamanho"]:checked');
  if (tamanhoSelecionado) {
    var tamanho = tamanhoSelecionado.value;
    if (tamanho === 'M') preco += 2;
    if (tamanho === 'G') preco += 4;
  }
  
  var extras = document.querySelectorAll('input[name="extra"]:checked');
  for (var i = 0; i < extras.length; i++) {
    preco += parseFloat(extras[i].getAttribute('data-preco'));
  }
  
  document.getElementById('preco-item').textContent = preco.toFixed(2).replace('.', ',');
}

// Event listeners para atualizar preco
var tamanhoInputs = document.querySelectorAll('input[name="tamanho"]');
for (var i = 0; i < tamanhoInputs.length; i++) {
  tamanhoInputs[i].addEventListener('change', atualizarPrecoModal);
}

var extraInputs = document.querySelectorAll('input[name="extra"]');
for (var j = 0; j < extraInputs.length; j++) {
  extraInputs[j].addEventListener('change', atualizarPrecoModal);
}

// Carrinho
function adicionarAoCarrinho() {
  if (!produtoSelecionado) return;
  
  var tamanhoSelecionado = document.querySelector('input[name="tamanho"]:checked');
  var tamanho = tamanhoSelecionado ? tamanhoSelecionado.value : 'P';
  
  var extrasChecked = document.querySelectorAll('input[name="extra"]:checked');
  var extras = [];
  for (var i = 0; i < extrasChecked.length; i++) {
    extras.push(extrasChecked[i].value);
  }
  
  var preco = produtoSelecionado.preco;
  if (tamanho === 'M') preco += 2;
  if (tamanho === 'G') preco += 4;
  
  for (var k = 0; k < extrasChecked.length; k++) {
    preco += parseFloat(extrasChecked[k].getAttribute('data-preco'));
  }
  
  var item = {
    id: Date.now(),
    produtoId: produtoSelecionado.id,
    nome: produtoSelecionado.nome,
    tamanho: tamanho,
    extras: extras,
    preco: preco,
    quantidade: 1
  };
  
  carrinho.push(item);
  atualizarContadores();
  fecharModal();
}

function renderizarCarrinho() {
  var lista = document.getElementById('carrinho-lista');
  
  if (carrinho.length === 0) {
    var html = '<div class="carrinho-vazio">';
    html += '<i data-lucide="shopping-cart" class="icon-vazio"></i>';
    html += '<p>Seu carrinho esta vazio</p>';
    html += '<p>Adicione itens do nosso cardapio!</p>';
    html += '</div>';
    lista.innerHTML = html;
    document.getElementById('btn-pagar').disabled = true;
  } else {
    var itensHtml = '';
    for (var i = 0; i < carrinho.length; i++) {
      var item = carrinho[i];
      itensHtml += '<div class="carrinho-item">';
      itensHtml += '<div class="item-info">';
      itensHtml += '<h4>' + item.nome + '</h4>';
      itensHtml += '<p class="item-detalhes">Tamanho: ' + item.tamanho;
      if (item.extras.length > 0) {
        itensHtml += '<br>Extras: ' + item.extras.join(', ');
      }
      itensHtml += '</p>';
      itensHtml += '<p class="item-preco">R$ ' + (item.preco * item.quantidade).toFixed(2).replace('.', ',') + '</p>';
      itensHtml += '</div>';
      itensHtml += '<div class="item-controles">';
      itensHtml += '<button onclick="alterarQuantidade(' + item.id + ', -1)"><i data-lucide="minus" size="16"></i></button>';
      itensHtml += '<span>' + item.quantidade + '</span>';
      itensHtml += '<button onclick="alterarQuantidade(' + item.id + ', 1)"><i data-lucide="plus" size="16"></i></button>';
      itensHtml += '</div>';
      itensHtml += '<button class="btn-remover" onclick="removerItem(' + item.id + ')"><i data-lucide="trash-2" size="18"></i></button>';
      itensHtml += '</div>';
    }
    lista.innerHTML = itensHtml;
    document.getElementById('btn-pagar').disabled = false;
  }

  lucide.createIcons();
  
  atualizarTotal();
}

function alterarQuantidade(itemId, delta) {
  var item = null;
  for (var i = 0; i < carrinho.length; i++) {
    if (carrinho[i].id === itemId) {
      item = carrinho[i];
      break;
    }
  }
  
  if (!item) return;
  
  item.quantidade += delta;
  
  if (item.quantidade <= 0) {
    removerItem(itemId);
  } else {
    renderizarCarrinho();
  }
}

function removerItem(itemId) {
  var novoCarrinho = [];
  for (var i = 0; i < carrinho.length; i++) {
    if (carrinho[i].id !== itemId) {
      novoCarrinho.push(carrinho[i]);
    }
  }
  carrinho = novoCarrinho;
  renderizarCarrinho();
  atualizarContadores();
}

function atualizarTotal() {
  var total = 0;
  for (var i = 0; i < carrinho.length; i++) {
    total += carrinho[i].preco * carrinho[i].quantidade;
  }
  document.getElementById('total-carrinho').textContent = total.toFixed(2).replace('.', ',');
}

function atualizarContadores() {
  var totalItens = 0;
  for (var i = 0; i < carrinho.length; i++) {
    totalItens += carrinho[i].quantidade;
  }
  document.getElementById('contador-carrinho').textContent = totalItens;
  document.getElementById('contador-carrinho-2').textContent = totalItens;
}

// Pagamento
function atualizarTelaPagamento() {
  var total = 0;
  for (var i = 0; i < carrinho.length; i++) {
    total += carrinho[i].preco * carrinho[i].quantidade;
  }
  document.getElementById('total-pagamento').textContent = total.toFixed(2).replace('.', ',');
  numPessoas = 1;
  document.getElementById('num-pessoas').textContent = numPessoas;
  atualizarValorDividido();
  
  var areas = document.querySelectorAll('.area-pagamento');
  for (var j = 0; j < areas.length; j++) {
    areas[j].classList.remove('ativo');
  }
  
  var metodos = document.querySelectorAll('.metodo-btn');
  for (var k = 0; k < metodos.length; k++) {
    metodos[k].classList.remove('ativo');
  }
}

function alterarDivisao(delta) {
  numPessoas = numPessoas + delta;
  if (numPessoas < 1) numPessoas = 1;
  if (numPessoas > 10) numPessoas = 10;
  document.getElementById('num-pessoas').textContent = numPessoas;
  atualizarValorDividido();
}

function atualizarValorDividido() {
  var total = 0;
  for (var i = 0; i < carrinho.length; i++) {
    total += carrinho[i].preco * carrinho[i].quantidade;
  }
  var valorPorPessoa = total / numPessoas;
  document.getElementById('valor-por-pessoa').textContent = valorPorPessoa.toFixed(2).replace('.', ',');
}

function selecionarMetodo(metodo, botao) {
  var metodos = document.querySelectorAll('.metodo-btn');
  for (var i = 0; i < metodos.length; i++) {
    metodos[i].classList.remove('ativo');
  }
  botao.classList.add('ativo');
  
  var areas = document.querySelectorAll('.area-pagamento');
  for (var j = 0; j < areas.length; j++) {
    areas[j].classList.remove('ativo');
  }
  
  document.getElementById('area-' + metodo).classList.add('ativo');
}

function simularPagamento() {
  numeroPedido = Math.floor(Math.random() * 900) + 100;
  document.getElementById('numero-pedido').textContent = numeroPedido;
  navegarPara('tela-confirmacao');
  iniciarBarraProgresso();
}

// Confirmacao
function iniciarBarraProgresso() {
  var barra = document.getElementById('barra-preparo');
  var tempoEl = document.getElementById('tempo-restante');
  var progresso = 0;
  
  barra.style.width = '0%';
  
  var intervalo = setInterval(function() {
    progresso += 2;
    barra.style.width = progresso + '%';
    
    if (progresso < 30) {
      tempoEl.textContent = 'Preparando seu pedido...';
    } else if (progresso < 70) {
      tempoEl.textContent = 'Quase pronto!';
    } else if (progresso < 100) {
      tempoEl.textContent = 'Finalizando...';
    } else {
      tempoEl.textContent = 'Pedido pronto para retirada!';
      clearInterval(intervalo);
    }
  }, 200);
}

function novoPedido() {
  carrinho = [];
  numPessoas = 1;
  atualizarContadores();
  navegarPara('tela-splash');
}

// Fechar modal ao clicar fora
document.getElementById('modal-customizacao').addEventListener('click', function(e) {
  if (e.target.id === 'modal-customizacao') {
    fecharModal();
  }
});

// Inicializacao
document.addEventListener('DOMContentLoaded', function() {
  atualizarContadores();
  lucide.createIcons();
});
