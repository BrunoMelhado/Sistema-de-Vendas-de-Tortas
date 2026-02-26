/* ===================================
   ARQUIVO: produtos.js
   DESCRIÇÃO: Lógica da página de cadastro de produtos
   AUTOR: Seu Nome
   =================================== */

// ===== VARIÁVEIS GLOBAIS =====
let modalAberto = false;
let isMobile = false;
let produtosFiltrados = [];
let proximoIdProduto = 1;
let produtoEditando = null; // Armazena o produto sendo editado

// ===== DETECÇÃO DE DISPOSITIVO =====
/**
 * Verifica se o dispositivo é móvel
 */
function detectarDispositivo() {
    isMobile = window.innerWidth <= 768;
    console.log(`📱 Dispositivo detectado: ${isMobile ? 'Móvel' : 'Desktop'}`);
}

// ===== INICIALIZAÇÃO DA APLICAÇÃO =====
/**
 * Função principal que inicia a aplicação
 * Executa quando o DOM estiver completamente carregado
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Iniciando página de Produtos...');
    
    // Detecta tipo de dispositivo
    detectarDispositivo();
    
    // Carrega os dados iniciais
    carregarDadosIniciais();
    
    // Configura os event listeners
    configurarEventListeners();
    
    // Adiciona listener para redimensionamento
    window.addEventListener('resize', handleResize);
    
    console.log('✅ Página de Produtos iniciada com sucesso!');
});

// ===== CARREGAMENTO DE DADOS =====
/**
 * Carrega todos os dados iniciais da página
 */
async function carregarDadosIniciais() {
    try {
        // Carrega produtos do mock
        await carregarProdutos();
        
        // Aplica filtros iniciais
        aplicarFiltros();
        
    } catch (error) {
        console.error('❌ Erro ao carregar dados iniciais:', error);
        mostrarMensagemErro('Erro ao carregar dados. Tente novamente.');
    }
}

/**
 * Carrega a lista de produtos
 */
async function carregarProdutos() {
    try {
        // Busca os produtos (simulando chamada de API)
        const produtos = await DataService.getProdutos();
        
        // Adiciona campo status aos produtos (para compatibilidade)
        produtos.forEach(produto => {
            if (!produto.status) {
                produto.status = produto.estoque > 0 ? 'ativo' : 'inativo';
            }
        });
        
        // Calcula o próximo ID baseado nos produtos existentes
        if (produtos.length > 0) {
            const maxId = Math.max(...produtos.map(p => p.id));
            proximoIdProduto = maxId + 1;
        }
        
        console.log('📦 Produtos carregados:', produtos.length);
        
    } catch (error) {
        console.error('❌ Erro ao carregar produtos:', error);
    }
}

// ===== CONFIGURAÇÃO DE EVENT LISTENERS =====
/**
 * Configura todos os event listeners da aplicação
 */
function configurarEventListeners() {
    // Event listener para o formulário de produto
    const formProduto = document.getElementById('productForm');
    if (formProduto) {
        formProduto.addEventListener('submit', handleFormSubmit);
    }
    
    // Event listener para fechar modal clicando fora
    const modalOverlay = document.getElementById('modalOverlay');
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function(event) {
            // Fecha o modal só se clicar no overlay (fora do modal)
            if (event.target === modalOverlay) {
                closeModal();
            }
        });
    }
    
    // Event listener para tecla ESC fechar modal
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modalAberto) {
            closeModal();
        }
    });
    
    // Event listener para o campo de preço (formatação monetária)
    const precoInput = document.getElementById('produtoPreco');
    if (precoInput) {
        precoInput.addEventListener('input', formatarPreco);
    }
    
    console.log('🎧 Event listeners configurados');
}

// ===== FUNÇÕES DO SIDEBAR =====
/**
 * Alterna a expansão/recolhimento do menu lateral
 * @param {string} menuId - ID do submenu a ser alternado
 */
function toggleMenu(menuId) {
    // Obtém o submenu
    const submenu = document.getElementById(`${menuId}-submenu`);
    const arrow = event.currentTarget.querySelector('.menu-arrow');
    
    // Alterna a classe 'expanded'
    submenu.classList.toggle('expanded');
    
    // Rotaciona a seta
    arrow.classList.toggle('rotated');
    
    console.log(`📂 Menu ${menuId} ${submenu.classList.contains('expanded') ? 'expandido' : 'recolhido'}`);
}

/**
 * Alterna a visibilidade do sidebar
 */
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.querySelector('.main-content');
    
    sidebarAberto = !sidebarAberto;
    
    if (isMobile) {
        // Em dispositivos móveis, usa a classe mobile-open
        if (sidebarAberto) {
            sidebar.classList.add('mobile-open');
            // Adiciona overlay para fechar ao clicar fora
            adicionarOverlayMobile();
        } else {
            sidebar.classList.remove('mobile-open');
            removerOverlayMobile();
        }
    } else {
        // Em desktop, usa a lógica original
        if (sidebarAberto) {
            sidebar.classList.remove('collapsed');
            mainContent.classList.remove('expanded');
        } else {
            sidebar.classList.add('collapsed');
            mainContent.classList.add('expanded');
        }
    }
    
    console.log(`🔄 Sidebar ${sidebarAberto ? 'aberto' : 'fechado'} (${isMobile ? 'móvel' : 'desktop'})`);
}

/**
 * Adiciona overlay para fechar sidebar em dispositivos móveis
 */
function adicionarOverlayMobile() {
    // Remove overlay existente se houver
    removerOverlayMobile();
    
    const overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    overlay.id = 'sidebarOverlay';
    
    // Estilos do overlay
    Object.assign(overlay.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        zIndex: '1000',
        opacity: '0',
        transition: 'opacity 0.3s ease'
    });
    
    // Adiciona evento de clique para fechar
    overlay.addEventListener('click', function() {
        if (sidebarAberto) {
            toggleSidebar();
        }
    });
    
    document.body.appendChild(overlay);
    
    // Anima a entrada
    setTimeout(() => {
        overlay.style.opacity = '1';
    }, 10);
}

/**
 * Remove o overlay do sidebar
 */
function removerOverlayMobile() {
    const overlay = document.getElementById('sidebarOverlay');
    if (overlay) {
        overlay.style.opacity = '0';
        setTimeout(() => {
            if (overlay.parentNode) {
                overlay.parentNode.removeChild(overlay);
            }
        }, 300);
    }
}

/**
 * Lida com o redimensionamento da janela
 */
function handleResize() {
    const novoIsMobile = window.innerWidth <= 768;
    
    if (novoIsMobile !== isMobile) {
        detectarDispositivo();
        
        // Remove overlay se mudar de móvel para desktop
        if (!novoIsMobile) {
            removerOverlayMobile();
            const sidebar = document.getElementById('sidebar');
            sidebar.classList.remove('mobile-open');
        }
    }
}

// Adiciona o event listener ao botão do sidebar
document.getElementById('sidebarToggle').addEventListener('click', toggleSidebar);

// ===== FUNÇÕES DO MODAL =====
/**
 * Abre o modal de novo produto
 */
function openModal() {
    const modalOverlay = document.getElementById('modalOverlay');
    modalOverlay.classList.add('active');
    modalAberto = true;
    
    // Limpa o formulário
    document.getElementById('productForm').reset();
    
    // Reseta variável de edição
    produtoEditando = null;
    
    // Gera e exibe o próximo ID
    gerarProximoId();
    
    // Atualiza o título do modal
    document.querySelector('.modal-title').textContent = 'Novo Produto';
    
    console.log('🔓 Modal aberto para novo produto');
}

/**
 * Fecha o modal de novo produto
 */
function closeModal() {
    const modalOverlay = document.getElementById('modalOverlay');
    modalOverlay.classList.remove('active');
    modalAberto = false;
    
    console.log('🔒 Modal fechado');
}

/**
 * Gera o próximo ID de produto automaticamente
 */
function gerarProximoId() {
    const idInput = document.getElementById('produtoId');
    idInput.value = `#${proximoIdProduto.toString().padStart(3, '0')}`;
    console.log(`🆔 Gerado ID: ${idInput.value}`);
}

// ===== MANIPULAÇÃO DO FORMULÁRIO =====
/**
 * Lida com o envio do formulário de produto
 * @param {Event} event - Evento de submit
 */
async function handleFormSubmit(event) {
    event.preventDefault(); // Impede o envio padrão do formulário
    
    try {
        // Obtém os dados do formulário
        const formData = new FormData(event.target);
        
        // Cria o objeto do produto
        const dadosProduto = {
            nome: formData.get('nome').trim(),
            estoque: parseInt(formData.get('estoque')),
            preco: parseFloat(formData.get('preco')),
            status: formData.get('status')
        };
        
        // Validações adicionais
        if (!dadosProduto.nome) {
            throw new Error('Nome do produto é obrigatório');
        }
        
        if (dadosProduto.estoque < 0) {
            throw new Error('Estoque não pode ser negativo');
        }
        
        if (dadosProduto.preco <= 0) {
            throw new Error('Preço deve ser maior que zero');
        }
        
        let produtoSalvo;
        
        if (produtoEditando) {
            // Atualizando produto existente
            produtoSalvo = await DataService.atualizarProduto(produtoEditando.id, dadosProduto);
            mostrarMensagemSucesso('Produto atualizado com sucesso!');
            console.log('💾 Produto atualizado:', produtoSalvo);
        } else {
            // Criando novo produto
            dadosProduto.id = proximoIdProduto;
            produtoSalvo = await DataService.criarProduto(dadosProduto);
            mostrarMensagemSucesso('Produto cadastrado com sucesso!');
            console.log('💾 Novo produto cadastrado:', produtoSalvo);
        }
        
        // Fecha o modal
        closeModal();
        
        // Atualiza os dados
        await carregarDadosIniciais();
        
    } catch (error) {
        console.error('❌ Erro ao salvar produto:', error.message);
        mostrarMensagemErro(error.message || 'Erro ao salvar produto. Verifique os dados e tente novamente.');
    }
}

/**
 * Formata o campo de preço enquanto o usuário digita
 * @param {Event} event - Evento de input
 */
function formatarPreco(event) {
    let valor = event.target.value;
    
    // Remove caracteres não numéricos
    valor = valor.replace(/[^0-9]/g, '');
    
    // Converte para número e formata
    if (valor) {
        const numero = parseFloat(valor) / 100;
        event.target.value = numero.toFixed(2);
    }
}

// ===== FUNÇÕES DE FILTROS =====
/**
 * Aplica os filtros na lista de produtos
 */
function aplicarFiltros() {
    try {
        // Obtém os valores dos filtros
        const filtroNome = document.getElementById('filtroNome').value.toLowerCase().trim();
        const filtroStatus = document.getElementById('filtroStatus').value;
        const filtroEstoque = document.getElementById('filtroEstoque').value;
        const filtroPrecoMin = parseFloat(document.getElementById('filtroPrecoMin').value) || 0;
        const filtroPrecoMax = parseFloat(document.getElementById('filtroPrecoMax').value) || Infinity;
        
        // Obtém todos os produtos
        const todosProdutos = MockData.produtos;
        
        // Aplica os filtros
        produtosFiltrados = todosProdutos.filter(produto => {
            // Filtro por nome
            if (filtroNome && !produto.nome.toLowerCase().includes(filtroNome)) {
                return false;
            }
            
            // Filtro por status
            if (filtroStatus !== 'todos' && produto.status !== filtroStatus) {
                return false;
            }
            
            // Filtro por estoque
            if (filtroEstoque === 'com-estoque' && produto.estoque <= 0) {
                return false;
            }
            if (filtroEstoque === 'sem-estoque' && produto.estoque > 0) {
                return false;
            }
            
            // Filtro por faixa de preço
            if (produto.preco < filtroPrecoMin || produto.preco > filtroPrecoMax) {
                return false;
            }
            
            return true;
        });
        
        // Atualiza a tabela com os produtos filtrados
        atualizarTabelaProdutos();
        
        console.log(`🔍 Filtros aplicados: ${produtosFiltrados.length} produtos encontrados`);
        
    } catch (error) {
        console.error('❌ Erro ao aplicar filtros:', error);
    }
}

/**
 * Limpa todos os filtros
 */
function limparFiltros() {
    // Limpa os campos de filtro
    document.getElementById('filtroNome').value = '';
    document.getElementById('filtroStatus').value = 'todos';
    document.getElementById('filtroEstoque').value = 'todos';
    document.getElementById('filtroPrecoMin').value = '';
    document.getElementById('filtroPrecoMax').value = '';
    
    // Aplica os filtros limpos
    aplicarFiltros();
    
    console.log('🧹 Filtros limpos');
}

// ===== FUNÇÕES DA TABELA =====
/**
 * Atualiza a tabela de produtos com os dados filtrados
 */
function atualizarTabelaProdutos() {
    try {
        const tbody = document.getElementById('productsTableBody');
        const noResults = document.getElementById('noResults');
        const resultsCount = document.getElementById('resultsCount');
        
        // Limpa a tabela
        tbody.innerHTML = '';
        
        // Atualiza o contador de resultados
        resultsCount.textContent = `(${produtosFiltrados.length} produtos)`;
        
        if (produtosFiltrados.length === 0) {
            // Mostra mensagem de nenhum resultado
            noResults.style.display = 'flex';
            tbody.style.display = 'none';
        } else {
            // Esconde mensagem de nenhum resultado
            noResults.style.display = 'none';
            tbody.style.display = '';
            
            // Adiciona cada produto à tabela
            produtosFiltrados.forEach(produto => {
                const tr = criarLinhaProduto(produto);
                tbody.appendChild(tr);
            });
        }
        
    } catch (error) {
        console.error('❌ Erro ao atualizar tabela de produtos:', error);
    }
}

/**
 * Cria uma linha (tr) para a tabela de produtos
 * @param {Object} produto - Dados do produto
 * @returns {HTMLTableRowElement} Linha da tabela
 */
function criarLinhaProduto(produto) {
    const tr = document.createElement('tr');
    
    // Adiciona classe CSS baseada no estoque
    if (produto.estoque === 0) {
        tr.classList.add('sem-estoque');
    } else if (produto.estoque <= 2) {
        tr.classList.add('estoque-baixo');
    }
    
    // Adiciona cursor pointer para indicar que é clicável
    tr.style.cursor = 'pointer';
    
    // Adiciona evento de duplo clique para editar
    tr.addEventListener('dblclick', function() {
        editarProduto(produto.id);
    });
    
    // Adiciona tooltip para mobile (toque longo)
    tr.title = 'Duplo clique para editar';
    
    // Cria as células da tabela
    tr.innerHTML = `
        <td>#${produto.id.toString().padStart(3, '0')}</td>
        <td class="produto-nome">${produto.nome}</td>
        <td class="produto-estoque">
            <span class="estoque-badge ${produto.estoque > 0 ? 'com-estoque' : 'sem-estoque'}">
                ${produto.estoque}
            </span>
        </td>
        <td class="produto-preco">${formatarMoeda(produto.preco)}</td>
        <td>
            <span class="status-badge ${produto.status}">
                ${produto.status === 'ativo' ? 'Ativo' : 'Inativo'}
            </span>
        </td>
    `;
    
    return tr;
}

// ===== FUNÇÕES DE AÇÃO DOS PRODUTOS =====
/**
 * Edita um produto existente
 * @param {number} id - ID do produto
 */
function editarProduto(id) {
    const produto = MockData.produtos.find(p => p.id === id);
    if (produto) {
        // Armazena o produto sendo editado
        produtoEditando = produto;
        
        // Abre o modal
        const modalOverlay = document.getElementById('modalOverlay');
        modalOverlay.classList.add('active');
        modalAberto = true;
        
        // Preenche o formulário com os dados do produto
        document.getElementById('produtoId').value = `#${produto.id.toString().padStart(3, '0')}`;
        document.getElementById('produtoNome').value = produto.nome;
        document.getElementById('produtoEstoque').value = produto.estoque;
        document.getElementById('produtoPreco').value = produto.preco.toFixed(2);
        
        // Marca o status correto
        const statusRadio = document.querySelector(`input[name="status"][value="${produto.status}"]`);
        if (statusRadio) {
            statusRadio.checked = true;
        }
        
        // Atualiza o título do modal
        document.querySelector('.modal-title').textContent = 'Editar Produto';
        
        console.log('📝 Editando produto:', produto);
    }
}

/**
 * Alterna o status de um produto
 * @param {number} id - ID do produto
 */
async function toggleStatus(id) {
    try {
        const produto = MockData.produtos.find(p => p.id === id);
        if (produto) {
            // Alterna o status
            produto.status = produto.status === 'ativo' ? 'inativo' : 'ativo';
            
            // Mostra mensagem de sucesso
            mostrarMensagemSucesso(`Status do produto "${produto.nome}" alterado para ${produto.status === 'ativo' ? 'Ativo' : 'Inativo'}`);
            
            // Atualiza a tabela
            aplicarFiltros();
            
            console.log('🔄 Status alterado:', produto);
        }
    } catch (error) {
        console.error('❌ Erro ao alterar status:', error);
        mostrarMensagemErro('Erro ao alterar status do produto.');
    }
}

// ===== FUNÇÕES DE ATUALIZAÇÃO =====
/**
 * Atualiza a tabela de produtos (botão refresh)
 */
async function refreshProducts() {
    // Mostra indicador de carregamento
    const btnRefresh = document.querySelector('.btn-refresh');
    const originalContent = btnRefresh.innerHTML;
    btnRefresh.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Atualizando...';
    btnRefresh.disabled = true;
    
    try {
        await carregarDadosIniciais();
        mostrarMensagemSucesso('Produtos atualizados com sucesso!');
    } catch (error) {
        console.error('❌ Erro ao atualizar produtos:', error);
        mostrarMensagemErro('Erro ao atualizar produtos.');
    } finally {
        // Restaura o botão
        btnRefresh.innerHTML = originalContent;
        btnRefresh.disabled = false;
    }
}

// ===== FUNÇÕES DE MENSAGENS =====
/**
 * Mostra uma mensagem de sucesso
 * @param {string} mensagem - Mensagem a ser exibida
 */
function mostrarMensagemSucesso(mensagem) {
    criarToast(mensagem, 'success');
}

/**
 * Mostra uma mensagem de erro
 * @param {string} mensagem - Mensagem a ser exibida
 */
function mostrarMensagemErro(mensagem) {
    criarToast(mensagem, 'error');
}

/**
 * Mostra uma mensagem informativa
 * @param {string} mensagem - Mensagem a ser exibida
 */
function mostrarMensagemInfo(mensagem) {
    criarToast(mensagem, 'info');
}

/**
 * Cria um toast (notificação flutuante)
 * @param {string} mensagem - Mensagem a ser exibida
 * @param {string} tipo - Tipo do toast ('success', 'error', 'info')
 */
function criarToast(mensagem, tipo) {
    // Remove toasts existentes
    const toastExistente = document.querySelector('.toast');
    if (toastExistente) {
        toastExistente.remove();
    }
    
    // Define cor baseada no tipo
    const cores = {
        success: '#28a745',
        error: '#dc3545',
        info: '#17a2b8'
    };
    
    const icones = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        info: 'fa-info-circle'
    };
    
    // Cria o elemento toast
    const toast = document.createElement('div');
    toast.className = `toast ${tipo}`;
    toast.innerHTML = `
        <i class="fas ${icones[tipo]}"></i>
        <span>${mensagem}</span>
    `;
    
    // Adiciona estilos inline (em um projeto real, usaria CSS)
    Object.assign(toast.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        backgroundColor: cores[tipo],
        color: 'white',
        padding: '15px 20px',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        zIndex: '3000',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        fontSize: '14px',
        minWidth: '250px',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease'
    });
    
    // Adiciona ao body
    document.body.appendChild(toast);
    
    // Anima a entrada
    setTimeout(() => {
        toast.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove após 3 segundos
    setTimeout(() => {
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 3000);
    
    console.log(`📢 Toast ${tipo}: ${mensagem}`);
}

// ===== FUNÇÕES DE DEBUG =====
/**
 * Função para debug - mostra os dados atuais no console
 */
function debugDados() {
    console.group('🐛 Debug - Dados dos Produtos');
    console.log('MockData.produtos:', MockData.produtos);
    console.log('Produtos filtrados:', produtosFiltrados);
    console.log('Próximo ID:', proximoIdProduto);
    console.log('Estado Modal:', modalAberto);
    console.groupEnd();
}

// Adiciona a função de debug ao escopo global para acesso via console
window.debugDados = debugDados;
