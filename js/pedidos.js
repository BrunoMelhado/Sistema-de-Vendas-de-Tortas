/* ===================================
   ARQUIVO: pedidos.js
   DESCRIÇÃO: Lógica da página de acompanhamento de pedidos
   AUTOR: Seu Nome
   =================================== */

// ===== VARIÁVEIS GLOBAIS =====
let modalAberto = false;
let isMobile = false;
let pedidosFiltrados = [];
let intervaloAtualizacao = null; // Armazena o intervalo de atualização automática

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
    console.log('🚀 Iniciando página de Pedidos...');
    
    // Detecta tipo de dispositivo
    detectarDispositivo();
    
    // Carrega os dados iniciais
    carregarDadosIniciais();
    
    // Configura os event listeners
    configurarEventListeners();
    
    // Adiciona listener para redimensionamento
    window.addEventListener('resize', handleResize);
    
    // Inicia a atualização automática
    iniciarAtualizacaoAutomatica();
    
    console.log('✅ Página de Pedidos iniciada com sucesso!');
});

// ===== CARREGAMENTO DE DADOS =====
/**
 * Carrega todos os dados iniciais da página
 */
async function carregarDadosIniciais() {
    try {
        // Carrega pedidos do mock
        await carregarPedidos();
        
        // Carrega produtos para o filtro
        await carregarProdutosFiltro();
        
        // Aplica filtros iniciais
        aplicarFiltros();
        
        // Atualiza estatísticas
        atualizarEstatisticas();
        
    } catch (error) {
        console.error('❌ Erro ao carregar dados iniciais:', error);
        mostrarMensagemErro('Erro ao carregar dados. Tente novamente.');
    }
}

/**
 * Carrega a lista de pedidos
 */
async function carregarPedidos() {
    try {
        // Busca os pedidos (simulando chamada de API)
        const pedidos = await DataService.getPedidos();
        
        // Adiciona campos adicionais aos pedidos (para compatibilidade)
        pedidos.forEach(pedido => {
            if (!pedido.dataCriacao) {
                // Simula data de criação mais recente para alguns pedidos
                const agora = new Date();
                const minutosAtras = Math.floor(Math.random() * 120); // 0 a 120 minutos atrás
                pedido.dataCriacao = new Date(agora.getTime() - minutosAtras * 60000);
            }
            
            if (!pedido.tipoPedido) {
                pedido.tipoPedido = Math.random() > 0.5 ? 'entrega' : 'retirada';
            }
            
            if (!pedido.predio) {
                pedido.predio = Math.random() > 0.5 ? 'Prédio 1' : 'Prédio 2';
            }
            
            if (!pedido.andar) {
                pedido.andar = Math.floor(Math.random() * 3) + 1;
            }
            
            if (!pedido.quantidadeProdutos) {
                pedido.quantidadeProdutos = Math.floor(Math.random() * 5) + 1;
            }
            
            if (!pedido.totalVenda) {
                pedido.totalVenda = parseFloat((Math.random() * 200 + 50).toFixed(2));
            }
            
            // Normaliza o status
            if (pedido.status === 'pendente') {
                pedido.status = 'em-preparo';
            } else if (pedido.status === 'finalizado') {
                pedido.status = 'concluido';
            }
        });
        
        console.log('📦 Pedidos carregados:', pedidos.length);
        
    } catch (error) {
        console.error('❌ Erro ao carregar pedidos:', error);
    }
}

/**
 * Carrega a lista de produtos para o filtro
 */
async function carregarProdutosFiltro() {
    try {
        const produtos = await DataService.getProdutos();
        const selectProduto = document.getElementById('filtroProduto');
        
        // Limpa opções existentes (exceto a primeira)
        selectProduto.innerHTML = '<option value="">Todos os produtos</option>';
        
        // Adiciona os produtos
        produtos.forEach(produto => {
            const option = document.createElement('option');
            option.value = produto.nome;
            option.textContent = produto.nome;
            selectProduto.appendChild(option);
        });
        
        console.log('📋 Produtos carregados para filtro:', produtos.length);
        
    } catch (error) {
        console.error('❌ Erro ao carregar produtos para filtro:', error);
    }
}

// ===== CONFIGURAÇÃO DE EVENT LISTENERS =====
/**
 * Configura todos os event listeners da aplicação
 */
function configurarEventListeners() {
    // Event listener para tecla ESC fechar modal (se existir)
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
 * Remove o overlay mobile
 */
function removerOverlayMobile() {
    const overlayExistente = document.getElementById('sidebarOverlay');
    if (overlayExistente) {
        overlayExistente.remove();
    }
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
        opacity: '0'
    });
}

/**
 * Lida com o redimensionamento da janela
 */
function handleResize() {
    // Se a tela for redimensionada, verifica se precisa ajustar o sidebar
    const isMobile = window.innerWidth <= 768;
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    
    if (isMobile && sidebar.classList.contains('collapsed')) {
        // Em mobile, se o sidebar estiver colapsado, remove o estado expandido do main
        mainContent.classList.remove('expanded');
    } else if (!isMobile && sidebar.classList.contains('collapsed')) {
        // Em desktop, se o sidebar estiver colapsado, mantém o main expandido
        mainContent.classList.add('expanded');
    }
    
    console.log(`📱 Tela redimensionada: ${isMobile ? 'móvel' : 'desktop'}`);
}

/**
 * Fecha o modal (se existir)
 */
function closeModal() {
    const modal = document.querySelector('.modal');
    const overlay = document.querySelector('.modal-overlay');
    
    if (modal) {
        modal.style.display = 'none';
    }
    
    if (overlay) {
        overlay.style.display = 'none';
    }
    
    modalAberto = false;
    console.log('🔒 Modal fechado');
}

// ===== FUNÇÕES DE FILTROS =====
/**
 * Aplica os filtros na lista de pedidos
 */
function aplicarFiltros() {
    try {
        // Obtém os valores dos filtros
        const filtroNumero = document.getElementById('filtroNumero').value.trim();
        const filtroCliente = document.getElementById('filtroCliente').value.toLowerCase().trim();
        const filtroStatus = document.getElementById('filtroStatus').value;
        const filtroProduto = document.getElementById('filtroProduto').value;
        
        // Obtém todos os pedidos
        const todosPedidos = MockData.pedidos;
        
        // Aplica os filtros
        pedidosFiltrados = todosPedidos.filter(pedido => {
            // Filtro por número do pedido
            if (filtroNumero && !pedido.id.toString().includes(filtroNumero)) {
                return false;
            }
            
            // Filtro por nome do cliente
            if (filtroCliente && !pedido.cliente.toLowerCase().includes(filtroCliente)) {
                return false;
            }
            
            // Filtro por status
            if (filtroStatus !== 'todos' && pedido.status !== filtroStatus) {
                return false;
            }
            
            // Filtro por produto
            if (filtroProduto && pedido.produto !== filtroProduto) {
                return false;
            }
            
            return true;
        });
        
        // Atualiza a tabela com os pedidos filtrados
        atualizarTabelaPedidos();
        
        // Atualiza estatísticas
        atualizarEstatisticas();
        
        console.log(` Filtros aplicados: ${pedidosFiltrados.length} pedidos encontrados`);
        
    } catch (error) {
        console.error(' Erro ao aplicar filtros:', error);
    }
}

/**
 * Limpa todos os filtros
 */
function limparFiltros() {
    // Limpa os campos de filtro
    document.getElementById('filtroNumero').value = '';
    document.getElementById('filtroCliente').value = '';
    document.getElementById('filtroStatus').value = 'todos';
    document.getElementById('filtroProduto').value = '';
    
    // Aplica os filtros limpos
    aplicarFiltros();
    
    console.log(' Filtros limpos');
}

// ===== FUNÇÕES DA TABELA =====
/**
 * Atualiza a tabela de pedidos com os dados filtrados
 */
function atualizarTabelaPedidos() {
    try {
        const tbody = document.getElementById('ordersTableBody');
        const noResults = document.getElementById('noResults');
        
        // Limpa a tabela
        tbody.innerHTML = '';
        
        // Verifica se há pedidos para exibir
        if (pedidosFiltrados.length === 0) {
            noResults.style.display = 'flex';
            return;
        }
        
        // Esconde a mensagem de nenhum resultado
        noResults.style.display = 'none';
        
        // Adiciona cada pedido à tabela
        pedidosFiltrados.forEach(pedido => {
            const tr = criarLinhaPedido(pedido);
            tbody.appendChild(tr);
        });
        
        // Atualiza o contador de resultados
        atualizarContadorResultados();
        
        console.log(` Tabela atualizada: ${pedidosFiltrados.length} pedidos exibidos`);
        
    } catch (error) {
        console.error(' Erro ao atualizar tabela:', error);
    }
}

/**
 * Cria uma linha (tr) para a tabela de pedidos
 * @param {Object} pedido - Dados do pedido
 * @returns {HTMLTableRowElement} Linha da tabela
 */
function criarLinhaPedido(pedido) {
    const tr = document.createElement('tr');
    
    //  APLICAÇÃO DA COR BASEADA NO STATUS DO PEDIDO
    // Usando as mesmas cores da home para consistência visual
    if (pedido.status === 'pendente') {
        tr.classList.add('pedido-pendente');
    } else if (pedido.status === 'entregando') {
        tr.classList.add('pedido-entregando');
    } else if (pedido.status === 'concluido') {
        tr.classList.add('pedido-concluido');
    } else if (pedido.status === 'cancelado') {
        tr.classList.add('pedido-cancelado');
    }
    
    // Cria as células da tabela
    tr.innerHTML = `
        <td class="pedido-numero">#${pedido.id}</td>
        <td class="pedido-cliente">${pedido.cliente}</td>
        <td class="pedido-produto">${pedido.produto}</td>
        <td class="pedido-quantidade">${pedido.quantidade}</td>
        <td>
            <span class="status-badge ${pedido.status}">
                ${getStatusTexto(pedido.status)}
            </span>
        </td>
        <td class="pedido-data">${pedido.data}</td>
    `;
    
    return tr;
}

/**
 * Obtém o texto do status formatado
 * @param {string} status - Status do pedido
 * @returns {string} Texto formatado do status
 */
function getStatusTexto(status) {
    const statusMap = {
        'pendente': 'Pendente',
        'entregando': 'Entregando',
        'concluido': 'Concluído',
        'cancelado': 'Cancelado'
    };
    return statusMap[status] || status;
}

/**
 * Atualiza o contador de resultados
 */
function atualizarContadorResultados() {
    const contador = document.querySelector('.results-count');
    if (contador) {
        contador.textContent = `${pedidosFiltrados.length} pedido(s) encontrado(s)`;
    }
}

// ===== FUNÇÕES DE ESTATÍSTICAS =====
/**
 * Atualiza as estatísticas dos pedidos
 */
function atualizarEstatisticas() {
    try {
        // Contadores
        let pendente = 0;
        let entregando = 0;
        let concluido = 0;
        let cancelado = 0;
        
        // Percorre os pedidos filtrados
        pedidosFiltrados.forEach(pedido => {
            // Contagem por status
            if (pedido.status === 'pendente') {
                pendente++;
            } else if (pedido.status === 'entregando') {
                entregando++;
            } else if (pedido.status === 'concluido') {
                concluido++;
            } else if (pedido.status === 'cancelado') {
                cancelado++;
            }
        });
        
        // Atualiza os valores na tela
        document.getElementById('statPreparo').textContent = pendente;
        document.getElementById('statConcluido').textContent = concluido;
        document.getElementById('statEntrega').textContent = entregando;
        document.getElementById('statRetirada').textContent = cancelado;
        
        console.log(' Estatísticas atualizadas:', {
            pendente,
            entregando,
            concluido,
            cancelado
        });
        
    } catch (error) {
        console.error(' Erro ao atualizar estatísticas:', error);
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
        await carregarDadosIniciais();
        mostrarMensagemSucesso('Pedidos atualizados com sucesso!');
    } catch (error) {
        console.error(' Erro ao atualizar pedidos:', error);
        mostrarMensagemErro('Erro ao atualizar pedidos.');
    } finally {
        // Restaura o botão
        btnRefresh.innerHTML = originalContent;
        btnRefresh.disabled = false;
    }
}

/**
 * Inicia a atualização automática dos pedidos
 */
function iniciarAtualizacaoAutomatica() {
    // Para qualquer atualização anterior
    pararAtualizacaoAutomatica();
    
    // Atualiza a cada 30 segundos (30000 ms)
    intervaloAtualizacao = setInterval(async function() {
        console.log('🔄 Atualização automática dos pedidos...');
        await carregarDadosIniciais();
    }, 30000);
    
    console.log('⏰ Atualização automática iniciada (30 segundos)');
}

/**
 * Para a atualização automática dos pedidos
 */
function pararAtualizacaoAutomatica() {
    if (intervaloAtualizacao) {
        clearInterval(intervaloAtualizacao);
        intervaloAtualizacao = null;
        console.log('⏹️ Atualização automática parada');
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
    
    console.log(` Toast ${tipo}: ${mensagem}`);
}

// ===== FUNÇÕES DE EVENTOS =====
/**
 * Adiciona eventos de teclado para os filtros
 */
function adicionarEventosTeclado() {
    // Adiciona evento Enter nos campos de filtro
    const camposFiltro = document.querySelectorAll('.filter-group input, .filter-group select');
    camposFiltro.forEach(campo => {
        campo.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                aplicarFiltros();
            }
        });
    });
    
    // Adiciona evento Ctrl+K para focar no primeiro filtro
    document.addEventListener('keydown', function(event) {
        if (event.ctrlKey && event.key === 'k') {
            event.preventDefault();
            document.getElementById('filtroNumero').focus();
        }
    });
    
    console.log(' Eventos de teclado adicionados');
}

// ===== FUNÇÕES DE DEBUG =====
/**
 * Função para debug - mostra os dados atuais no console
 */
function debugDados() {
    console.group(' Debug - Dados dos Pedidos');
    console.log('MockData.pedidos:', MockData.pedidos);
    console.log('Pedidos filtrados:', pedidosFiltrados);
    console.log('Atualização automática:', intervaloAtualizacao ? 'Ativa' : 'Inativa');
    console.groupEnd();
}

// Adiciona a função de debug ao escopo global para acesso via console
window.debugDados = debugDados;

// ===== LIMPEZA AO SAIR DA PÁGINA =====
/**
 * Limpa recursos ao sair da página
 */
window.addEventListener('beforeunload', function() {
    // Para a atualização automática para não consumir recursos desnecessários
    pararAtualizacaoAutomatica();
    console.log('🧹 Limpando recursos ao sair da página...');
});
