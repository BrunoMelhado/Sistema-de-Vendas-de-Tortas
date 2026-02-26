/* ===================================
   ARQUIVO: clientes.js
   DESCRIÇÃO: Lógica da página de cadastro de clientes
   AUTOR: Seu Nome
   =================================== */

// ===== VARIÁVEIS GLOBAIS =====
let modalAberto = false;
let isMobile = false;
let clientesFiltrados = [];
let proximoIdCliente = 1;
let clienteEditando = null; // Armazena o cliente sendo editado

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
    console.log('🚀 Iniciando página de Clientes...');
    
    // Detecta tipo de dispositivo
    detectarDispositivo();
    
    // Carrega os dados iniciais
    carregarDadosIniciais();
    
    // Configura os event listeners
    configurarEventListeners();
    
    // Adiciona listener para redimensionamento
    window.addEventListener('resize', handleResize);
    
    console.log('✅ Página de Clientes iniciada com sucesso!');
});

// ===== CARREGAMENTO DE DADOS =====
/**
 * Carrega todos os dados iniciais da página
 */
async function carregarDadosIniciais() {
    try {
        // Carrega clientes do mock
        await carregarClientes();
        
        // Aplica filtros iniciais
        aplicarFiltros();
        
    } catch (error) {
        console.error('❌ Erro ao carregar dados iniciais:', error);
        mostrarMensagemErro('Erro ao carregar dados. Tente novamente.');
    }
}

/**
 * Carrega a lista de clientes
 */
async function carregarClientes() {
    try {
        // Busca os clientes (simulando chamada de API)
        const clientes = await DataService.getClientes();
        
        // Adiciona campos adicionais aos clientes (para compatibilidade)
        clientes.forEach(cliente => {
            if (!cliente.status) {
                cliente.status = 'ativo';
            }
            if (!cliente.quantidadeCompras) {
                cliente.quantidadeCompras = Math.floor(Math.random() * 20) + 1;
            }
            if (!cliente.totalDeve) {
                cliente.totalDeve = Math.random() > 0.7 ? parseFloat((Math.random() * 500).toFixed(2)) : 0;
            }
            if (!cliente.totalGasto) {
                cliente.totalGasto = parseFloat((Math.random() * 2000 + 100).toFixed(2));
            }
            if (!cliente.predio) {
                cliente.predio = 'predio1';
            }
            if (!cliente.andar) {
                cliente.andar = '1';
            }
        });
        
        // Calcula o próximo ID baseado nos clientes existentes
        if (clientes.length > 0) {
            const maxId = Math.max(...clientes.map(c => c.id));
            proximoIdCliente = maxId + 1;
        }
        
        console.log('👥 Clientes carregados:', clientes.length);
        
    } catch (error) {
        console.error('❌ Erro ao carregar clientes:', error);
    }
}

// ===== CONFIGURAÇÃO DE EVENT LISTENERS =====
/**
 * Configura todos os event listeners da aplicação
 */
function configurarEventListeners() {
    // Event listener para o formulário de cliente
    const formCliente = document.getElementById('clientForm');
    if (formCliente) {
        formCliente.addEventListener('submit', handleFormSubmit);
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
    
    // Event listener para formatação de telefone
    const telefoneInput = document.getElementById('clienteTelefone');
    if (telefoneInput) {
        telefoneInput.addEventListener('input', formatarTelefone);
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
 * Abre o modal de novo cliente
 */
function openModal() {
    const modalOverlay = document.getElementById('modalOverlay');
    modalOverlay.classList.add('active');
    modalAberto = true;
    
    // Limpa o formulário
    document.getElementById('clientForm').reset();
    
    // Reseta variável de edição
    clienteEditando = null;
    
    // Gera e exibe o próximo ID
    gerarProximoId();
    
    // Atualiza o título do modal
    document.querySelector('.modal-title').textContent = 'Novo Cliente';
    
    // Reseta o select de andares
    const selectAndar = document.getElementById('clienteAndar');
    selectAndar.innerHTML = '<option value="">Selecione primeiro o prédio</option>';
    selectAndar.disabled = true;
    
    console.log('🔓 Modal aberto para novo cliente');
}

/**
 * Fecha o modal de novo cliente
 */
function closeModal() {
    const modalOverlay = document.getElementById('modalOverlay');
    modalOverlay.classList.remove('active');
    modalAberto = false;
    
    console.log('🔒 Modal fechado');
}

/**
 * Gera o próximo ID de cliente automaticamente
 */
function gerarProximoId() {
    const idInput = document.getElementById('clienteId');
    idInput.value = `#${proximoIdCliente.toString().padStart(3, '0')}`;
    console.log(`🆔 Gerado ID: ${idInput.value}`);
}

/**
 * Atualiza os andares disponíveis baseado no prédio selecionado
 */
function atualizarAndares() {
    const selectPredio = document.getElementById('clientePredio');
    const selectAndar = document.getElementById('clienteAndar');
    const predioSelecionado = selectPredio.value;
    
    // Limpa o select de andares
    selectAndar.innerHTML = '<option value="">Selecione um andar</option>';
    
    if (predioSelecionado === 'predio1') {
        // Prédio 1: andares 1 e 2
        selectAndar.innerHTML += `
            <option value="1">1° Andar</option>
            <option value="2">2° Andar</option>
        `;
    } else if (predioSelecionado === 'predio2') {
        // Prédio 2: andares 1, 2 e 3
        selectAndar.innerHTML += `
            <option value="1">1° Andar</option>
            <option value="2">2° Andar</option>
            <option value="3">3° Andar</option>
        `;
    }
    
    // Habilita o select de andares
    selectAndar.disabled = false;
    
    console.log(`🏢 Andares atualizados para: ${predioSelecionado}`);
}

// ===== MANIPULAÇÃO DO FORMULÁRIO =====
/**
 * Lida com o envio do formulário de cliente
 * @param {Event} event - Evento de submit
 */
async function handleFormSubmit(event) {
    event.preventDefault(); // Impede o envio padrão do formulário
    
    try {
        // Obtém os dados do formulário
        const formData = new FormData(event.target);
        
        // Cria o objeto do cliente
        const dadosCliente = {
            nome: formData.get('nome').trim(),
            telefone: formData.get('telefone').trim(),
            email: formData.get('email').trim() || null,
            status: formData.get('status'),
            predio: formData.get('predio'),
            andar: formData.get('andar')
        };
        
        // Validações adicionais
        if (!dadosCliente.nome) {
            throw new Error('Nome do cliente é obrigatório');
        }
        
        if (!dadosCliente.telefone) {
            throw new Error('Telefone do cliente é obrigatório');
        }
        
        if (!dadosCliente.predio) {
            throw new Error('Prédio é obrigatório');
        }
        
        if (!dadosCliente.andar) {
            throw new Error('Andar é obrigatório');
        }
        
        // Validação de email (se fornecido)
        if (dadosCliente.email && !validarEmail(dadosCliente.email)) {
            throw new Error('Email inválido');
        }
        
        let clienteSalvo;
        
        if (clienteEditando) {
            // Atualizando cliente existente
            clienteSalvo = await DataService.atualizarCliente(clienteEditando.id, dadosCliente);
            mostrarMensagemSucesso('Cliente atualizado com sucesso!');
            console.log('💾 Cliente atualizado:', clienteSalvo);
        } else {
            // Criando novo cliente
            dadosCliente.id = proximoIdCliente;
            clienteSalvo = await DataService.criarCliente(dadosCliente);
            mostrarMensagemSucesso('Cliente cadastrado com sucesso!');
            console.log('💾 Novo cliente cadastrado:', clienteSalvo);
        }
        
        // Fecha o modal
        closeModal();
        
        // Atualiza os dados
        await carregarDadosIniciais();
        
    } catch (error) {
        console.error('❌ Erro ao salvar cliente:', error.message);
        mostrarMensagemErro(error.message || 'Erro ao salvar cliente. Verifique os dados e tente novamente.');
    }
}

/**
 * Formata o campo de telefone enquanto o usuário digita
 * @param {Event} event - Evento de input
 */
function formatarTelefone(event) {
    let telefone = event.target.value.replace(/\D/g, ''); // Remove caracteres não numéricos
    
    // Aplica formatação (XX) XXXXX-XXXX
    if (telefone.length <= 2) {
        telefone = `(${telefone}`;
    } else if (telefone.length <= 7) {
        telefone = `(${telefone.slice(0, 2)}) ${telefone.slice(2)}`;
    } else {
        telefone = `(${telefone.slice(0, 2)}) ${telefone.slice(2, 7)}-${telefone.slice(7, 11)}`;
    }
    
    event.target.value = telefone;
}

/**
 * Valida o formato do email
 * @param {string} email - Email a ser validado
 * @returns {boolean} True se email válido
 */
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// ===== FUNÇÕES DE FILTROS =====
/**
 * Aplica os filtros na lista de clientes
 */
function aplicarFiltros() {
    try {
        // Obtém os valores dos filtros
        const filtroNome = document.getElementById('filtroNome').value.toLowerCase().trim();
        const filtroTelefone = document.getElementById('filtroTelefone').value.replace(/\D/g, ''); // Remove formatação
        const filtroStatus = document.getElementById('filtroStatus').value;
        
        // Obtém todos os clientes
        const todosClientes = MockData.clientes;
        
        // Aplica os filtros
        clientesFiltrados = todosClientes.filter(cliente => {
            // Filtro por nome
            if (filtroNome && !cliente.nome.toLowerCase().includes(filtroNome)) {
                return false;
            }
            
            // Filtro por telefone
            if (filtroTelefone) {
                const telefoneCliente = cliente.telefone.replace(/\D/g, '');
                if (!telefoneCliente.includes(filtroTelefone)) {
                    return false;
                }
            }
            
            // Filtro por status
            if (filtroStatus !== 'todos' && cliente.status !== filtroStatus) {
                return false;
            }
            
            return true;
        });
        
        // Atualiza a tabela com os clientes filtrados
        atualizarTabelaClientes();
        
        console.log(`🔍 Filtros aplicados: ${clientesFiltrados.length} clientes encontrados`);
        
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
    document.getElementById('filtroTelefone').value = '';
    document.getElementById('filtroStatus').value = 'todos';
    
    // Aplica os filtros limpos
    aplicarFiltros();
    
    console.log('🧹 Filtros limpos');
}

// ===== FUNÇÕES DA TABELA =====
/**
 * Atualiza a tabela de clientes com os dados filtrados
 */
function atualizarTabelaClientes() {
    try {
        const tbody = document.getElementById('clientsTableBody');
        const noResults = document.getElementById('noResults');
        const resultsCount = document.getElementById('resultsCount');
        
        // Limpa a tabela
        tbody.innerHTML = '';
        
        // Atualiza o contador de resultados
        resultsCount.textContent = `(${clientesFiltrados.length} clientes)`;
        
        if (clientesFiltrados.length === 0) {
            // Mostra mensagem de nenhum resultado
            noResults.style.display = 'flex';
            tbody.style.display = 'none';
        } else {
            // Esconde mensagem de nenhum resultado
            noResults.style.display = 'none';
            tbody.style.display = '';
            
            // Adiciona cada cliente à tabela
            clientesFiltrados.forEach(cliente => {
                const tr = criarLinhaCliente(cliente);
                tbody.appendChild(tr);
            });
        }
        
    } catch (error) {
        console.error('❌ Erro ao atualizar tabela de clientes:', error);
    }
}

/**
 * Cria uma linha (tr) para a tabela de clientes
 * @param {Object} cliente - Dados do cliente
 * @returns {HTMLTableRowElement} Linha da tabela
 */
function criarLinhaCliente(cliente) {
    const tr = document.createElement('tr');
    
    // Adiciona cursor pointer para indicar que é clicável
    tr.style.cursor = 'pointer';
    
    // Adiciona evento de duplo clique para editar
    tr.addEventListener('dblclick', function() {
        editarCliente(cliente.id);
    });
    
    // Adiciona tooltip para mobile (toque longo)
    tr.title = 'Duplo clique para editar';
    
    // Cria as células da tabela
    tr.innerHTML = `
        <td class="cliente-nome">${cliente.nome}</td>
        <td class="cliente-compras">${cliente.quantidadeCompras}</td>
        <td class="cliente-deve ${cliente.totalDeve > 0 ? 'com-divida' : ''}">
            ${formatarMoeda(cliente.totalDeve)}
        </td>
        <td class="cliente-gasto">${formatarMoeda(cliente.totalGasto)}</td>
        <td>
            <span class="status-badge ${cliente.status}">
                ${cliente.status === 'ativo' ? 'Ativo' : 'Inativo'}
            </span>
        </td>
    `;
    
    return tr;
}

// ===== FUNÇÕES DE AÇÃO DOS CLIENTES =====
/**
 * Edita um cliente existente
 * @param {number} id - ID do cliente
 */
function editarCliente(id) {
    const cliente = MockData.clientes.find(c => c.id === id);
    if (cliente) {
        // Armazena o cliente sendo editado
        clienteEditando = cliente;
        
        // Abre o modal
        const modalOverlay = document.getElementById('modalOverlay');
        modalOverlay.classList.add('active');
        modalAberto = true;
        
        // Preenche o formulário com os dados do cliente
        document.getElementById('clienteId').value = `#${cliente.id.toString().padStart(3, '0')}`;
        document.getElementById('clienteNome').value = cliente.nome;
        document.getElementById('clienteTelefone').value = cliente.telefone;
        document.getElementById('clienteEmail').value = cliente.email || '';
        
        // Marca o status correto
        const statusRadio = document.querySelector(`input[name="status"][value="${cliente.status}"]`);
        if (statusRadio) {
            statusRadio.checked = true;
        }
        
        // Preenche os dados de entrega
        document.getElementById('clientePredio').value = cliente.predio || '';
        
        // Atualiza os andares baseado no prédio
        atualizarAndares();
        
        // Seleciona o andar correto
        setTimeout(() => {
            const andarSelect = document.getElementById('clienteAndar');
            if (cliente.andar) {
                andarSelect.value = cliente.andar;
            }
        }, 100);
        
        // Atualiza o título do modal
        document.querySelector('.modal-title').textContent = 'Editar Cliente';
        
        console.log('📝 Editando cliente:', cliente);
    }
}

// ===== FUNÇÕES DE ATUALIZAÇÃO =====
/**
 * Atualiza a tabela de clientes (botão refresh)
 */
async function refreshClients() {
    // Mostra indicador de carregamento
    const btnRefresh = document.querySelector('.btn-refresh');
    const originalContent = btnRefresh.innerHTML;
    btnRefresh.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Atualizando...';
    btnRefresh.disabled = true;
    
    try {
        await carregarDadosIniciais();
        mostrarMensagemSucesso('Clientes atualizados com sucesso!');
    } catch (error) {
        console.error('❌ Erro ao atualizar clientes:', error);
        mostrarMensagemErro('Erro ao atualizar clientes.');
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
    console.group('🐛 Debug - Dados dos Clientes');
    console.log('MockData.clientes:', MockData.clientes);
    console.log('Clientes filtrados:', clientesFiltrados);
    console.log('Próximo ID:', proximoIdCliente);
    console.log('Estado Modal:', modalAberto);
    console.groupEnd();
}

// Adiciona a função de debug ao escopo global para acesso via console
window.debugDados = debugDados;
