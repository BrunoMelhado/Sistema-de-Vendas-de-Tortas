/* ===================================
   ARQUIVO: main.js
   DESCRIÇÃO: Lógica principal do dashboard
   AUTOR: Seu Nome
   =================================== */

// ===== VARIÁVEIS GLOBAIS =====
let sidebarAberto = true;
let modalAberto = false;
let isMobile = false;

// ===== DETECÇÃO DE DISPOSITIVO =====
/**
 * Verifica se o dispositivo é móvel
 */
function detectarDispositivo() {
    isMobile = window.innerWidth <= 768;
    
    // Se for móvel, fecha o sidebar por padrão
    if (isMobile && sidebarAberto) {
        sidebarAberto = false;
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.querySelector('.main-content');
        
        sidebar.classList.add('collapsed');
        mainContent.classList.add('expanded');
    }
    
    console.log(`📱 Dispositivo detectado: ${isMobile ? 'Móvel' : 'Desktop'}`);
}

// ===== INICIALIZAÇÃO DA APLICAÇÃO =====
/**
 * Função principal que inicia a aplicação
 * Executa quando o DOM estiver completamente carregado
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Iniciando Dashboard do Sistema de Tortas...');
    
    // Detecta tipo de dispositivo
    detectarDispositivo();
    
    // Carrega os dados iniciais
    carregarDadosIniciais();
    
    // Configura os event listeners
    configurarEventListeners();
    
    // Define a data atual no formulário
    definirDataAtual();
    
    // Adiciona listener para redimensionamento
    window.addEventListener('resize', handleResize);
    
    console.log('✅ Dashboard iniciado com sucesso!');
});

// ===== CARREGAMENTO DE DADOS =====
/**
 * Carrega todos os dados iniciais do dashboard
 */
async function carregarDadosIniciais() {
    try {
        // Carrega dados dos cards de resumo
        await carregarCardsResumo();
        
        // Carrega dados da tabela de pedidos
        await carregarTabelaPedidos();
        
        // Carrega dados dos selects do modal
        await carregarSelectsModal();
        
    } catch (error) {
        console.error('❌ Erro ao carregar dados iniciais:', error);
        mostrarMensagemErro('Erro ao carregar dados. Tente novamente.');
    }
}

/**
 * Carrega os dados dos cards de resumo
 */
async function carregarCardsResumo() {
    try {
        // Busca os dados de resumo (simulando chamada de API)
        const dados = await DataService.getSummaryData();
        
        // Atualiza os cards com os dados
        document.getElementById('totalVendas').textContent = formatarMoeda(dados.totalVendas);
        document.getElementById('pedidosPendentes').textContent = dados.pedidosPendentes;
        document.getElementById('estoqueBaixo').textContent = dados.estoqueBaixo;
        document.getElementById('faturamentoDia').textContent = formatarMoeda(dados.faturamentoDia);
        
        console.log('📊 Cards de resumo atualizados:', dados);
        
    } catch (error) {
        console.error('❌ Erro ao carregar cards de resumo:', error);
    }
}

/**
 * Carrega a tabela de pedidos
 */
async function carregarTabelaPedidos() {
    try {
        // Busca os pedidos (simulando chamada de API)
        const pedidos = await DataService.getPedidos();
        
        // Obtém o corpo da tabela
        const tbody = document.getElementById('ordersTableBody');
        
        // Limpa a tabela
        tbody.innerHTML = '';
        
        // Adiciona cada pedido à tabela
        pedidos.forEach(pedido => {
            const tr = criarLinhaPedido(pedido);
            tbody.appendChild(tr);
        });
        
        console.log('📋 Tabela de pedidos atualizada:', pedidos.length, 'pedidos');
        
    } catch (error) {
        console.error('❌ Erro ao carregar tabela de pedidos:', error);
    }
}

/**
 * Carrega os selects do modal com clientes e produtos
 */
async function carregarSelectsModal() {
    try {
        // Busca clientes e produtos
        const [clientes, produtos] = await Promise.all([
            DataService.getClientes(),
            DataService.getProdutos()
        ]);
        
        // Preenche o select de clientes
        const selectCliente = document.getElementById('cliente');
        selectCliente.innerHTML = '<option value="">Selecione um cliente</option>';
        clientes.forEach(cliente => {
            const option = document.createElement('option');
            option.value = cliente.id;
            option.textContent = cliente.nome;
            selectCliente.appendChild(option);
        });
        
        // Preenche o select de produtos
        const selectProduto = document.getElementById('produto');
        selectProduto.innerHTML = '<option value="">Selecione um produto</option>';
        produtos.forEach(produto => {
            const option = document.createElement('option');
            option.value = produto.id;
            option.textContent = `${produto.nome} - R$ ${produto.preco.toFixed(2)}`;
            selectProduto.appendChild(option);
        });
        
        console.log('📝 Selects do modal atualizados');
        
    } catch (error) {
        console.error('❌ Erro ao carregar selects do modal:', error);
    }
}

// ===== FUNÇÕES DE CRIAÇÃO DE ELEMENTOS =====
/**
 * Cria uma linha (tr) para a tabela de pedidos
 * @param {Object} pedido - Dados do pedido
 * @returns {HTMLTableRowElement} Linha da tabela
 */
function criarLinhaPedido(pedido) {
    const tr = document.createElement('tr');
    
    // Cria as células da tabela
    tr.innerHTML = `
        <td>#${pedido.id}</td>
        <td>${pedido.cliente}</td>
        <td>${pedido.produto}</td>
        <td>${pedido.quantidade}</td>
        <td><span class="status ${getStatusClass(pedido.status)}">${pedido.status}</span></td>
        <td>${pedido.data}</td>
    `;
    
    return tr;
}

// ===== CONFIGURAÇÃO DE EVENT LISTENERS =====
/**
 * Configura todos os event listeners da aplicação
 */
function configurarEventListeners() {
    // Event listener para o formulário de nova venda
    const formVenda = document.getElementById('saleForm');
    if (formVenda) {
        formVenda.addEventListener('submit', handleFormSubmit);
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
 * Abre o modal de nova venda
 */
function openModal() {
    const modalOverlay = document.getElementById('modalOverlay');
    modalOverlay.classList.add('active');
    modalAberto = true;
    
    // Limpa o formulário
    document.getElementById('saleForm').reset();
    definirDataAtual();
    
    console.log('🔓 Modal aberto');
}

/**
 * Fecha o modal de nova venda
 */
function closeModal() {
    const modalOverlay = document.getElementById('modalOverlay');
    modalOverlay.classList.remove('active');
    modalAberto = false;
    
    console.log('🔒 Modal fechado');
}

/**
 * Define a data atual no campo de data de pagamento
 */
function definirDataAtual() {
    const dataInput = document.getElementById('dataPagamento');
    const hoje = new Date().toISOString().split('T')[0];
    dataInput.value = hoje;
}

// ===== MANIPULAÇÃO DO FORMULÁRIO =====
/**
 * Lida com o envio do formulário de nova venda
 * @param {Event} event - Evento de submit
 */
async function handleFormSubmit(event) {
    event.preventDefault(); // Impede o envio padrão do formulário
    
    try {
        // Obtém os dados do formulário
        const formData = new FormData(event.target);
        
        // Busca os dados dos selects
        const clienteId = parseInt(formData.get('cliente'));
        const produtoId = parseInt(formData.get('produto'));
        
        const [cliente, produto] = await Promise.all([
            DataService.getClienteById(clienteId),
            DataService.getProdutoById(produtoId)
        ]);
        
        // Cria o objeto do novo pedido
        const novoPedido = {
            cliente: cliente.nome,
            produto: produto.nome,
            quantidade: parseInt(formData.get('quantidade')),
            status: 'pendente',
            tipoPedido: formData.get('tipoPedido'),
            dataPagamento: formData.get('dataPagamento')
        };
        
        // Simula o salvamento do pedido
        const pedidoSalvo = await DataService.criarPedido(novoPedido);
        
        // Mostra mensagem de sucesso
        mostrarMensagemSucesso('Venda registrada com sucesso!');
        
        // Fecha o modal
        closeModal();
        
        // Atualiza os dados
        await carregarDadosIniciais();
        
        console.log('💾 Nova venda registrada:', pedidoSalvo);
        
    } catch (error) {
        console.error('❌ Erro ao registrar venda:', error);
        mostrarMensagemErro('Erro ao registrar venda. Verifique os dados e tente novamente.');
    }
}

// ===== FUNÇÕES DE ATUALIZAÇÃO =====
/**
 * Atualiza a tabela de pedidos (botão refresh)
 */
async function refreshOrders() {
    // Mostra indicador de carregamento
    const btnRefresh = document.querySelector('.btn-refresh');
    const originalContent = btnRefresh.innerHTML;
    btnRefresh.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Atualizando...';
    btnRefresh.disabled = true;
    
    try {
        await carregarTabelaPedidos();
        mostrarMensagemSucesso('Pedidos atualizados com sucesso!');
    } catch (error) {
        console.error('❌ Erro ao atualizar pedidos:', error);
        mostrarMensagemErro('Erro ao atualizar pedidos.');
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
    // Cria um toast de sucesso
    criarToast(mensagem, 'success');
}

/**
 * Mostra uma mensagem de erro
 * @param {string} mensagem - Mensagem a ser exibida
 */
function mostrarMensagemErro(mensagem) {
    // Cria um toast de erro
    criarToast(mensagem, 'error');
}

/**
 * Cria um toast (notificação flutuante)
 * @param {string} mensagem - Mensagem a ser exibida
 * @param {string} tipo - Tipo do toast ('success' ou 'error')
 */
function criarToast(mensagem, tipo) {
    // Remove toasts existentes
    const toastExistente = document.querySelector('.toast');
    if (toastExistente) {
        toastExistente.remove();
    }
    
    // Cria o elemento toast
    const toast = document.createElement('div');
    toast.className = `toast ${tipo}`;
    toast.innerHTML = `
        <i class="fas ${tipo === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${mensagem}</span>
    `;
    
    // Adiciona estilos inline (em um projeto real, usaria CSS)
    Object.assign(toast.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        backgroundColor: tipo === 'success' ? '#28a745' : '#dc3545',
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
    console.group('🐛 Debug - Dados Atuais');
    console.log('MockData:', MockData);
    console.log('Estado Sidebar:', sidebarAberto);
    console.log('Estado Modal:', modalAberto);
    console.groupEnd();
}

// Adiciona a função de debug ao escopo global para acesso via console
window.debugDados = debugDados;
