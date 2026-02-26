/**
 * ===================================
   ARQUIVO ESPECÍFICO DA PÁGINA DE RELATÓRIO DE VENDAS
   =================================== 
   Este arquivo contém toda a lógica da página de relatório de vendas.
   
   IMPORTANTE PARA INICIANTES:
   - Este código está preparado para futura integração com backend
   - Os dados mockados simulam uma API real
   - Comentários detalhados explicam cada passo
   - Estrutura organizada facilita a manutenção
*/

// ===== VARIÁVEIS GLOBAIS =====
// Armazena os dados filtrados para manipulação
let relatorioFiltrado = [];
let intervaloAtualizacao = null;

// ===== INICIALIZAÇÃO =====
/**
 * Inicializa a página quando o DOM estiver carregado
 * Este é o ponto de entrada principal da aplicação
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Iniciando Relatório de Vendas...');
    
    // Passo 1: Carrega os dados iniciais
    carregarDadosIniciais();
    
    // Passo 2: Inicia a atualização automática (opcional)
    iniciarAtualizacaoAutomatica();
    
    // Passo 3: Configura eventos de teclado para melhor usabilidade
    configurarEventosTeclado();
    
    console.log('✅ Relatório de Vendas inicializado com sucesso');
});

// ===== FUNÇÕES PRINCIPAIS =====
/**
 * Carrega todos os dados iniciais da página
 * Esta função simula a chamada a uma API real
 */
async function carregarDadosIniciais() {
    try {
        console.log('📊 Carregando dados do relatório...');
        
        // Passo 1: Busca os dados do relatório (simulando API)
        const dadosRelatorio = await RelatorioVendasService.getDadosRelatorio();
        
        // Passo 2: Armazena os dados para uso nos filtros
        relatorioFiltrado = dadosRelatorio;
        
        // Passo 3: Atualiza a interface com os dados
        atualizarTabelaRelatorio();
        atualizarEstatisticas();
        
        console.log('📊 Dados do relatório carregados com sucesso');
        
    } catch (error) {
        console.error('❌ Erro ao carregar dados do relatório:', error);
        mostrarMensagemErro('Erro ao carregar dados. Tente novamente.');
    }
}

// ===== FUNÇÕES DE FILTROS =====
/**
 * Aplica os filtros na lista de produtos
 * Esta função é chamada sempre que um filtro é alterado
 */
function aplicarFiltros() {
    try {
        console.log('🔍 Aplicando filtros...');
        
        // Passo 1: Obtém os valores dos filtros
        const filtroNome = document.getElementById('filtroNome').value.toLowerCase().trim();
        const filtroStatus = document.getElementById('filtroStatus').value;
        const filtroPrecoMin = parseFloat(document.getElementById('filtroPrecoMin').value) || 0;
        const filtroPrecoMax = parseFloat(document.getElementById('filtroPrecoMax').value) || Infinity;
        const filtroEstoque = parseInt(document.getElementById('filtroEstoque').value) || 0;
        
        // Passo 2: Obtém todos os dados originais
        const todosDados = RelatorioVendasService.getDadosRelatorio();
        
        // Passo 3: Aplica os filtros em cada campo
        relatorioFiltrado = todosDados.filter(produto => {
            // Filtro por nome do produto
            if (filtroNome && !produto.nome.toLowerCase().includes(filtroNome)) {
                return false;
            }
            
            // Filtro por status
            if (filtroStatus !== 'todos' && produto.status !== filtroStatus) {
                return false;
            }
            
            // Filtro por faixa de preço
            if (produto.preco < filtroPrecoMin || produto.preco > filtroPrecoMax) {
                return false;
            }
            
            // Filtro por estoque mínimo
            if (produto.estoque < filtroEstoque) {
                return false;
            }
            
            return true;
        });
        
        // Passo 4: Atualiza a interface com os dados filtrados
        atualizarTabelaRelatorio();
        atualizarEstatisticas();
        
        console.log(`🔍 Filtros aplicados: ${relatorioFiltrado.length} produtos encontrados`);
        
    } catch (error) {
        console.error('❌ Erro ao aplicar filtros:', error);
    }
}

/**
 * Limpa todos os filtros e recarrega os dados
 * Função útil para resetar a visualização
 */
function limparFiltros() {
    try {
        console.log('🧹 Limpando filtros...');
        
        // Passo 1: Limpa todos os campos de filtro
        document.getElementById('filtroNome').value = '';
        document.getElementById('filtroStatus').value = 'todos';
        document.getElementById('filtroPrecoMin').value = '';
        document.getElementById('filtroPrecoMax').value = '';
        document.getElementById('filtroEstoque').value = '';
        
        // Passo 2: Recarrega os dados originais
        carregarDadosIniciais();
        
        console.log('🧹 Filtros limpos com sucesso');
        
    } catch (error) {
        console.error('❌ Erro ao limpar filtros:', error);
    }
}

// ===== FUNÇÕES DA TABELA =====
/**
 * Atualiza a tabela do relatório com os dados filtrados
 * Esta função renderiza dinamicamente as linhas da tabela
 */
function atualizarTabelaRelatorio() {
    try {
        console.log('📋 Atualizando tabela do relatório...');
        
        // Passo 1: Obtém referências aos elementos DOM
        const tbody = document.getElementById('reportTableBody');
        const noResults = document.getElementById('noResults');
        
        // Passo 2: Limpa a tabela atual
        tbody.innerHTML = '';
        
        // Passo 3: Verifica se há dados para exibir
        if (relatorioFiltrado.length === 0) {
            noResults.style.display = 'flex';
            atualizarContadorResultados(0);
            return;
        }
        
        // Passo 4: Esconde a mensagem de nenhum resultado
        noResults.style.display = 'none';
        
        // Passo 5: Adiciona cada produto à tabela
        relatorioFiltrado.forEach(produto => {
            const tr = criarLinhaRelatorio(produto);
            tbody.appendChild(tr);
        });
        
        // Passo 6: Atualiza o contador de resultados
        atualizarContadorResultados(relatorioFiltrado.length);
        
        console.log(`📋 Tabela atualizada: ${relatorioFiltrado.length} produtos exibidos`);
        
    } catch (error) {
        console.error('❌ Erro ao atualizar tabela:', error);
    }
}

/**
 * Cria uma linha (tr) para a tabela do relatório
 * @param {Object} produto - Dados do produto
 * @returns {HTMLTableRowElement} Linha da tabela
 */
function criarLinhaRelatorio(produto) {
    // Passo 1: Cria o elemento da linha
    const tr = document.createElement('tr');
    
    // Passo 2: Adiciona classe CSS baseada no status (para cores diferentes)
    if (produto.status === 'ativo') {
        tr.classList.add('produto-ativo');
    } else {
        tr.classList.add('produto-inativo');
    }
    
    // Passo 3: Adiciona evento de clique na linha inteira
    tr.style.cursor = 'pointer';
    tr.addEventListener('click', function() {
        abrirCadastroProduto(produto.codigo);
    });
    
    // Passo 4: Adiciona efeito de hover para mostrar que é clicável
    tr.addEventListener('mouseenter', function() {
        this.style.backgroundColor = 'rgba(255, 107, 53, 0.1)';
    });
    
    tr.addEventListener('mouseleave', function() {
        this.style.backgroundColor = '';
    });
    
    // Passo 5: Cria as células da tabela com os dados do produto (sem coluna de ações)
    tr.innerHTML = `
        <td class="codigo-produto">${produto.codigo}</td>
        <td class="nome-produto">${produto.nome}</td>
        <td class="preco-produto">${formatarMoeda(produto.preco)}</td>
        <td class="estoque-produto">${produto.estoque}</td>
        <td>
            <span class="status-badge ${produto.status}">
                ${getStatusTexto(produto.status)}
            </span>
        </td>
    `;
    
    // Passo 6: Retorna a linha criada
    return tr;
}

/**
 * Obtém o texto do status formatado para exibição
 * @param {string} status - Status do produto
 * @returns {string} Texto formatado do status
 */
function getStatusTexto(status) {
    const statusMap = {
        'ativo': 'Ativo',
        'inativo': 'Inativo'
    };
    return statusMap[status] || status;
}

/**
 * Formata um valor numérico como moeda brasileira
 * @param {number} valor - Valor a ser formatado
 * @returns {string} Valor formatado como moeda
 */
function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
}

/**
 * Atualiza o contador de resultados na interface
 * @param {number} quantidade - Número de resultados encontrados
 */
function atualizarContadorResultados(quantidade) {
    const contador = document.getElementById('resultsCount');
    if (contador) {
        contador.textContent = `${quantidade} produto(s) encontrado(s)`;
    }
}

// ===== FUNÇÕES DE ESTATÍSTICAS =====
/**
 * Atualiza as estatísticas do relatório
 * Calcula totais e contagens baseadas nos dados filtrados
 */
function atualizarEstatisticas() {
    try {
        console.log('📊 Atualizando estatísticas...');
        
        // Passo 1: Inicializa os contadores
        let totalVendas = 0;
        let totalProdutos = 0;
        let estoqueBaixo = 0;
        let produtosAtivos = 0;
        
        // Passo 2: Percorre os dados filtrados para calcular estatísticas
        relatorioFiltrado.forEach(produto => {
            // Total em vendas (simulado - poderia ser quantidade vendida * preço)
            totalVendas += produto.preco * (produto.vendidos || 1);
            
            // Total de produtos
            totalProdutos++;
            
            // Estoque baixo (menos de 5 unidades)
            if (produto.estoque < 5) {
                estoqueBaixo++;
            }
            
            // Produtos ativos
            if (produto.status === 'ativo') {
                produtosAtivos++;
            }
        });
        
        // Passo 3: Atualiza os valores na interface
        document.getElementById('totalVendas').textContent = formatarMoeda(totalVendas);
        document.getElementById('totalProdutos').textContent = totalProdutos;
        document.getElementById('estoqueBaixo').textContent = estoqueBaixo;
        document.getElementById('produtosAtivos').textContent = produtosAtivos;
        
        console.log('📊 Estatísticas atualizadas:', {
            totalVendas,
            totalProdutos,
            estoqueBaixo,
            produtosAtivos
        });
        
    } catch (error) {
        console.error('❌ Erro ao atualizar estatísticas:', error);
    }
}

// ===== FUNÇÕES DE AÇÃO =====
/**
 * Atualiza os dados do relatório (botão refresh)
 * Recarrega os dados do "servidor"
 */
async function refreshRelatorio() {
    try {
        console.log('🔄 Atualizando relatório...');
        
        // Passo 1: Mostra indicador de carregamento
        const btnRefresh = event.target;
        const originalContent = btnRefresh.innerHTML;
        btnRefresh.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Atualizando...';
        btnRefresh.disabled = true;
        
        // Passo 2: Recarrega os dados
        await carregarDadosIniciais();
        
        // Passo 3: Mostra mensagem de sucesso
        mostrarMensagemSucesso('Relatório atualizado com sucesso!');
        
    } catch (error) {
        console.error('❌ Erro ao atualizar relatório:', error);
        mostrarMensagemErro('Erro ao atualizar relatório.');
    } finally {
        // Passo 4: Restaura o botão
        const btnRefresh = event.target;
        btnRefresh.innerHTML = '<i class="fas fa-sync-alt"></i> Atualizar';
        btnRefresh.disabled = false;
    }
}

/**
 * Exporta o relatório para diferentes formatos
 * Simula a exportação para CSV ou PDF
 */
function exportarRelatorio() {
    try {
        console.log('📥 Exportando relatório...');
        
        // Passo 1: Simula a exportação (em um projeto real, geraria arquivo)
        mostrarMensagemInfo('Preparando exportação do relatório...');
        
        // Passo 2: Simula tempo de processamento
        setTimeout(() => {
            mostrarMensagemSucesso('Relatório exportado com sucesso!');
            console.log('📥 Relatório exportado (simulado)');
        }, 1500);
        
    } catch (error) {
        console.error('❌ Erro ao exportar relatório:', error);
        mostrarMensagemErro('Erro ao exportar relatório.');
    }
}

/**
 * Abre o cadastro/edição de um produto específico
 * Esta função é chamada quando o usuário clica em uma linha da tabela
 * @param {number} codigo - Código do produto
 */
function abrirCadastroProduto(codigo) {
    try {
        console.log(`📝 Abrindo cadastro do produto ${codigo}`);
        
        // Passo 1: Busca o produto pelo código
        const produto = relatorioFiltrado.find(p => p.codigo === codigo);
        
        if (produto) {
            // Passo 2: Simula a abertura do cadastro do produto
            // Em um projeto real, aqui abriria um modal ou redirecionaria para página de edição
            
            // Exibe mensagem informativa
            mostrarMensagemInfo(`Abrindo cadastro do produto: ${produto.nome}`);
            
            // Passo 3: Prepara os dados para o formulário de edição
            prepararFormularioEdicao(produto);
            
            // Passo 4: Log para debug
            console.log('📝 Dados do produto para edição:', produto);
            
            // Passo 5: Em um projeto real, você poderia:
            // - Abrir um modal com o formulário de edição
            // - Redirecionar para uma página de edição
            // - Preencher um formulário na mesma página
            
            // Exemplo de como seria em um projeto real:
            // abrirModalEdicao(produto);
            // ou
            // window.location.href = `produtos.html?editar=${codigo}`;
            
        } else {
            mostrarMensagemErro('Produto não encontrado.');
        }
        
    } catch (error) {
        console.error('❌ Erro ao abrir cadastro do produto:', error);
        mostrarMensagemErro('Erro ao abrir cadastro do produto.');
    }
}

/**
 * Prepara os dados do produto para o formulário de edição
 * Esta função simula o preenchimento de um formulário com os dados do produto
 * @param {Object} produto - Dados do produto
 */
function prepararFormularioEdicao(produto) {
    try {
        console.log('📋 Preparando formulário de edição...');
        
        // Simula o preenchimento de um formulário
        // Em um projeto real, você preencheria os campos do formulário:
        
        const dadosFormulario = {
            codigo: produto.codigo,
            nome: produto.nome,
            preco: produto.preco,
            estoque: produto.estoque,
            status: produto.status,
            categoria: produto.categoria,
            dataCadastro: produto.dataCadastro,
            ultimaVenda: produto.ultimaVenda
        };
        
        // Simula que os dados foram preparados
        console.log('📋 Dados preparados para o formulário:', dadosFormulario);
        
        // Em um projeto real, você faria algo como:
        // document.getElementById('codigo').value = produto.codigo;
        // document.getElementById('nome').value = produto.nome;
        // document.getElementById('preco').value = produto.preco;
        // document.getElementById('estoque').value = produto.estoque;
        // document.getElementById('status').value = produto.status;
        
        // Mostra mensagem de sucesso
        setTimeout(() => {
            mostrarMensagemSucesso('Dados do produto carregados para edição!');
        }, 1000);
        
    } catch (error) {
        console.error('❌ Erro ao preparar formulário:', error);
    }
}

/**
 * Exibe os detalhes de um produto específico
 * @param {number} codigo - Código do produto
 */
function verDetalhes(codigo) {
    try {
        console.log(`👁️ Visualizando detalhes do produto ${codigo}`);
        
        // Passo 1: Busca o produto pelo código
        const produto = relatorioFiltrados.find(p => p.codigo === codigo);
        
        if (produto) {
            // Passo 2: Simula exibição de detalhes (em um projeto real, abriria modal)
            mostrarMensagemInfo(`Detalhes do produto: ${produto.nome}`);
            console.log('👁️ Detalhes do produto:', produto);
        } else {
            mostrarMensagemErro('Produto não encontrado.');
        }
        
    } catch (error) {
        console.error('❌ Erro ao visualizar detalhes:', error);
        mostrarMensagemErro('Erro ao visualizar detalhes.');
    }
}

/**
 * Edita um produto específico
 * @param {number} codigo - Código do produto
 */
function editarProduto(codigo) {
    try {
        console.log(`✏️ Editando produto ${codigo}`);
        
        // Passo 1: Busca o produto pelo código
        const produto = relatorioFiltrados.find(p => p.codigo === codigo);
        
        if (produto) {
            // Passo 2: Simula edição (em um projeto real, abriria formulário)
            mostrarMensagemInfo(`Editando produto: ${produto.nome}`);
            console.log('✏️ Editando produto:', produto);
        } else {
            mostrarMensagemErro('Produto não encontrado.');
        }
        
    } catch (error) {
        console.error('❌ Erro ao editar produto:', error);
        mostrarMensagemErro('Erro ao editar produto.');
    }
}

// ===== FUNÇÕES DE ATUALIZAÇÃO AUTOMÁTICA =====
/**
 * Inicia a atualização automática dos dados
 * Atualiza a cada 30 segundos para manter dados frescos
 */
function iniciarAtualizacaoAutomatica() {
    // Passo 1: Para qualquer atualização anterior
    if (intervaloAtualizacao) {
        clearInterval(intervaloAtualizacao);
    }
    
    // Passo 2: Configura o intervalo de atualização
    intervaloAtualizacao = setInterval(async function() {
        console.log('🔄 Atualização automática do relatório...');
        await carregarDadosIniciais();
    }, 30000); // 30 segundos
    
    console.log('⏰ Atualização automática iniciada (30 segundos)');
}

/**
 * Para a atualização automática dos dados
 * Importante para liberar recursos quando a página não está em uso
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
 * Mostra uma mensagem de sucesso para o usuário
 * @param {string} mensagem - Mensagem a ser exibida
 */
function mostrarMensagemSucesso(mensagem) {
    criarToast(mensagem, 'success');
}

/**
 * Mostra uma mensagem de erro para o usuário
 * @param {string} mensagem - Mensagem a ser exibida
 */
function mostrarMensagemErro(mensagem) {
    criarToast(mensagem, 'error');
}

/**
 * Mostra uma mensagem informativa para o usuário
 * @param {string} mensagem - Mensagem a ser exibida
 */
function mostrarMensagemInfo(mensagem) {
    criarToast(mensagem, 'info');
}

/**
 * Cria uma notificação toast (flutuante)
 * @param {string} mensagem - Mensagem a ser exibida
 * @param {string} tipo - Tipo do toast ('success', 'error', 'info')
 */
function criarToast(mensagem, tipo) {
    try {
        // Passo 1: Remove toasts existentes
        const toastExistente = document.querySelector('.toast');
        if (toastExistente) {
            toastExistente.remove();
        }
        
        // Passo 2: Define cores e ícones baseados no tipo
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
        
        // Passo 3: Cria o elemento toast
        const toast = document.createElement('div');
        toast.className = `toast ${tipo}`;
        toast.innerHTML = `
            <i class="fas ${icones[tipo]}"></i>
            <span>${mensagem}</span>
        `;
        
        // Passo 4: Adiciona estilos inline (em um projeto real, usaria CSS)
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
        
        // Passo 5: Adiciona ao body
        document.body.appendChild(toast);
        
        // Passo 6: Anima a entrada
        setTimeout(() => {
            toast.style.transform = 'translateX(0)';
        }, 100);
        
        // Passo 7: Remove após 3 segundos
        setTimeout(() => {
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 3000);
        
        console.log(`📢 Toast ${tipo}: ${mensagem}`);
        
    } catch (error) {
        console.error('❌ Erro ao criar toast:', error);
    }
}

// ===== FUNÇÕES DE EVENTOS =====
/**
 * Configura eventos de teclado para melhor usabilidade
 * Atalhos e navegação por teclado
 */
function configurarEventosTeclado() {
    try {
        console.log('⌨️ Configurando eventos de teclado...');
        
        // Passo 1: Adiciona evento Enter nos campos de filtro
        const camposFiltro = document.querySelectorAll('.filter-group input, .filter-group select');
        camposFiltro.forEach(campo => {
            campo.addEventListener('keypress', function(event) {
                if (event.key === 'Enter') {
                    aplicarFiltros();
                }
            });
        });
        
        // Passo 2: Adiciona atalho Ctrl+L para limpar filtros
        document.addEventListener('keydown', function(event) {
            if (event.ctrlKey && event.key === 'l') {
                event.preventDefault();
                limparFiltros();
            }
        });
        
        // Passo 3: Adiciona atalho Ctrl+R para atualizar
        document.addEventListener('keydown', function(event) {
            if (event.ctrlKey && event.key === 'r') {
                event.preventDefault();
                refreshRelatorio();
            }
        });
        
        console.log('⌨️ Eventos de teclado configurados com sucesso');
        
    } catch (error) {
        console.error('❌ Erro ao configurar eventos de teclado:', error);
    }
}

// ===== LIMPEZA DE RECURSOS =====
/**
 * Limpa recursos ao sair da página
 * Importante para evitar vazamentos de memória
 */
window.addEventListener('beforeunload', function() {
    // Passo 1: Para a atualização automática
    pararAtualizacaoAutomatica();
    
    // Passo 2: Remove event listeners (se necessário)
    
    console.log('🧹 Limpando recursos ao sair da página...');
});

// ===== FUNÇÕES DE DEBUG =====
/**
 * Função para debug - mostra os dados atuais no console
 * Útil para desenvolvimento e troubleshooting
 */
function debugRelatorio() {
    console.group('🐛 Debug - Relatório de Vendas');
    console.log('Dados filtrados:', relatorioFiltrado);
    console.log('Total de produtos:', relatorioFiltrado.length);
    console.log('Atualização automática:', intervaloAtualizacao ? 'Ativa' : 'Inativa');
    
    // Mostra estatísticas detalhadas
    const ativos = relatorioFiltrado.filter(p => p.status === 'ativo').length;
    const inativos = relatorioFiltrado.filter(p => p.status === 'inativo').length;
    console.log('Produtos ativos:', ativos);
    console.log('Produtos inativos:', inativos);
    
    console.groupEnd();
}

// Adiciona a função de debug ao escopo global para acesso via console
window.debugRelatorio = debugRelatorio;
