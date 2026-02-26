/* ===================================
   ARQUIVO: mockData.js
   DESCRIÇÃO: Camada de dados simulados (mock)
   AUTOR: Seu Nome
   IMPORTANTE: Este arquivo será substituído por chamadas de API no futuro
   =================================== */

// ===== OBJETO PRINCIPAL DE DADOS =====
// Aqui centralizamos todos os dados que viriam do backend
const MockData = {
    
    // ===== DADOS DOS CARDS DE RESUMO =====
    // Estes valores seriam calculados no backend baseado nos dados reais
    summaryData: {
        totalVendas: 2450.80,  // Total vendido no dia
        pedidosPendentes: 12,   // Quantidade de pedidos pendentes
        estoqueBaixo: 3,        // Produtos com estoque baixo
        faturamentoDia: 3200.00 // Faturamento total do dia
    },
    
    // ===== DADOS DE CLIENTES =====
    // No futuro, viriam de uma tabela de clientes no banco de dados
    clientes: [
        { id: 1, nome: "Maria Silva", telefone: "(11) 98765-4321" },
        { id: 2, nome: "João Santos", telefone: "(11) 91234-5678" },
        { id: 3, nome: "Ana Oliveira", telefone: "(11) 99876-5432" },
        { id: 4, nome: "Carlos Pereira", telefone: "(11) 97654-3210" },
        { id: 5, nome: "Fernanda Costa", telefone: "(11) 95432-1098" }
    ],
    
    // ===== DADOS DE PRODUTOS =====
    // No futuro, viriam de uma tabela de produtos no banco de dados
    produtos: [
        { id: 1, nome: "Torta de Chocolate", preco: 45.00, estoque: 8 },
        { id: 2, nome: "Torta de Morango", preco: 42.00, estoque: 15 },
        { id: 3, nome: "Torta de Limão", preco: 38.00, estoque: 2 },  // Estoque baixo
        { id: 4, nome: "Torta de Prestígio", preco: 48.00, estoque: 12 },
        { id: 5, nome: "Torta de Maracujá", preco: 40.00, estoque: 1 },   // Estoque baixo
        { id: 6, nome: "Torta Romeu e Julieta", preco: 44.00, estoque: 20 },
        { id: 7, nome: "Torta de Ovomaltine", preco: 50.00, estoque: 0 }   // Estoque baixo
    ],
    
    // ===== DADOS DE PEDIDOS =====
    // No futuro, viriam de uma tabela de pedidos no banco de dados
    pedidos: [
        {
            id: 1001,
            cliente: "Maria Silva",
            produto: "Torta de Chocolate",
            quantidade: 2,
            status: "pendente",
            data: "25/02/2024 14:30"
        },
        {
            id: 1002,
            cliente: "João Santos",
            produto: "Torta de Morango",
            quantidade: 1,
            status: "entregando",
            data: "25/02/2024 14:15"
        },
        {
            id: 1003,
            cliente: "Ana Oliveira",
            produto: "Torta de Limão",
            quantidade: 3,
            status: "concluido",
            data: "25/02/2024 13:45"
        },
        {
            id: 1004,
            cliente: "Carlos Pereira",
            produto: "Torta de Prestígio",
            quantidade: 1,
            status: "pendente",
            data: "25/02/2024 13:20"
        },
        {
            id: 1005,
            cliente: "Fernanda Costa",
            produto: "Torta de Maracujá",
            quantidade: 2,
            status: "cancelado",
            data: "25/02/2024 12:50"
        },
        {
            id: 1006,
            cliente: "Maria Silva",
            produto: "Torta Romeu e Julieta",
            quantidade: 1,
            status: "entregando",
            data: "25/02/2024 12:30"
        },
        {
            id: 1007,
            cliente: "João Santos",
            produto: "Torta de Ovomaltine",
            quantidade: 2,
            status: "pendente",
            data: "25/02/2024 11:45"
        }
    ]
};

// ===== SERVIÇOS DE DADOS =====
// Estas funções simulam chamadas de API
// No futuro, serão substituídas por fetch/axios para endpoints reais

const DataService = {
    
    // ===== SERVIÇOS DOS CARDS DE RESUMO =====
    /**
     * Obtém os dados de resumo para os cards
     * @returns {Object} Dados de resumo
     */
    getSummaryData: function() {
        // Simula uma chamada de API com delay
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(MockData.summaryData);
            }, 300); // Delay de 300ms para simular tempo de resposta
        });
    },
    
    // ===== SERVIÇOS DE CLIENTES =====
    /**
     * Obtém a lista de todos os clientes
     * @returns {Array} Lista de clientes
     */
    getClientes: function() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(MockData.clientes);
            }, 200);
        });
    },
    
    /**
     * Obtém um cliente pelo ID
     * @param {number} id - ID do cliente
     * @returns {Object|null} Cliente encontrado ou null
     */
    getClienteById: function(id) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const cliente = MockData.clientes.find(c => c.id === id);
                resolve(cliente || null);
            }, 100);
        });
    },
    
    // ===== SERVIÇOS DE PRODUTOS =====
    /**
     * Obtém a lista de todos os produtos
     * @returns {Array} Lista de produtos
     */
    getProdutos: function() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(MockData.produtos);
            }, 200);
        });
    },
    
    /**
     * Obtém um produto pelo ID
     * @param {number} id - ID do produto
     * @returns {Object|null} Produto encontrado ou null
     */
    getProdutoById: function(id) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const produto = MockData.produtos.find(p => p.id === id);
                resolve(produto || null);
            }, 100);
        });
    },
    
    /**
     * Obtém produtos com estoque baixo
     * @returns {Array} Produtos com estoque <= 2
     */
    getProdutosEstoqueBaixo: function() {
        return new Promise((resolve) => {
            setTimeout(() => {
                const produtosBaixo = MockData.produtos.filter(p => p.estoque <= 2);
                resolve(produtosBaixo);
            }, 150);
        });
    },
    
    // ===== SERVIÇOS DE PEDIDOS =====
    /**
     * Obtém a lista de todos os pedidos
     * @returns {Array} Lista de pedidos
     */
    getPedidos: function() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(MockData.pedidos);
            }, 300);
        });
    },
    
    /**
     * Obtém pedidos por status
     * @param {string} status - Status do pedido
     * @returns {Array} Pedidos filtrados por status
     */
    getPedidosByStatus: function(status) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const pedidosFiltrados = MockData.pedidos.filter(p => p.status === status);
                resolve(pedidosFiltrados);
            }, 200);
        });
    },
    
    /**
     * Simula a criação de um novo pedido
     * @param {Object} novoPedido - Dados do novo pedido
     * @returns {Object} Pedido criado com ID
     */
    criarPedido: function(novoPedido) {
        return new Promise((resolve) => {
            setTimeout(() => {
                // Gera um ID aleatório para o novo pedido
                const pedidoComId = {
                    id: Math.floor(Math.random() * 9000) + 1000,
                    ...novoPedido,
                    data: new Date().toLocaleString('pt-BR')
                };
                
                // Adiciona ao array de pedidos (simulando salvamento no banco)
                MockData.pedidos.unshift(pedidoComId);
                
                resolve(pedidoComId);
            }, 500);
        });
    },
    
    /**
     * Simula a criação de um novo produto
     * @param {Object} novoProduto - Dados do novo produto
     * @returns {Object} Produto criado com ID
     */
    criarProduto: function(novoProduto) {
        return new Promise((resolve) => {
            setTimeout(() => {
                // Adiciona o produto ao array (simulando salvamento no banco)
                MockData.produtos.push(novoProduto);
                
                resolve(novoProduto);
            }, 500);
        });
    },
    
    /**
     * Simula atualização de um produto
     * @param {number} id - ID do produto
     * @param {Object} dadosAtualizados - Novos dados do produto
     * @returns {Object|null} Produto atualizado ou null
     */
    atualizarProduto: function(id, dadosAtualizados) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const produtoIndex = MockData.produtos.findIndex(p => p.id === id);
                if (produtoIndex !== -1) {
                    MockData.produtos[produtoIndex] = { ...MockData.produtos[produtoIndex], ...dadosAtualizados };
                    resolve(MockData.produtos[produtoIndex]);
                } else {
                    resolve(null);
                }
            }, 300);
        });
    },
    
    /**
     * Simula exclusão de um produto
     * @param {number} id - ID do produto
     * @returns {boolean} True se excluído com sucesso
     */
    excluirProduto: function(id) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const produtoIndex = MockData.produtos.findIndex(p => p.id === id);
                if (produtoIndex !== -1) {
                    MockData.produtos.splice(produtoIndex, 1);
                    resolve(true);
                } else {
                    resolve(false);
                }
            }, 300);
        });
    },
    
    /**
     * Simula atualização de status de um pedido
     * @param {number} id - ID do pedido
     * @param {string} novoStatus - Novo status
     * @returns {boolean} True se atualizado com sucesso
     */
    atualizarStatusPedido: function(id, novoStatus) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const pedido = MockData.pedidos.find(p => p.id === id);
                if (pedido) {
                    pedido.status = novoStatus;
                    resolve(true);
                } else {
                    resolve(false);
                }
            }, 300);
        });
    },
    
    // ===== SERVIÇOS DE CLIENTES =====
    /**
     * Obtém a lista de todos os clientes
     * @returns {Array} Lista de clientes
     */
    getClientes: function() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(MockData.clientes);
            }, 200);
        });
    },
    
    /**
     * Obtém um cliente pelo ID
     * @param {number} id - ID do cliente
     * @returns {Object|null} Cliente encontrado ou null
     */
    getClienteById: function(id) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const cliente = MockData.clientes.find(c => c.id === id);
                resolve(cliente || null);
            }, 100);
        });
    },
    
    /**
     * Simula a criação de um novo cliente
     * @param {Object} novoCliente - Dados do novo cliente
     * @returns {Object} Cliente criado com ID
     */
    criarCliente: function(novoCliente) {
        return new Promise((resolve) => {
            setTimeout(() => {
                // Adiciona o cliente ao array (simulando salvamento no banco)
                MockData.clientes.push(novoCliente);
                
                resolve(novoCliente);
            }, 500);
        });
    },
    
    /**
     * Simula atualização de um cliente
     * @param {number} id - ID do cliente
     * @param {Object} dadosAtualizados - Novos dados do cliente
     * @returns {Object|null} Cliente atualizado ou null
     */
    atualizarCliente: function(id, dadosAtualizados) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const clienteIndex = MockData.clientes.findIndex(c => c.id === id);
                if (clienteIndex !== -1) {
                    MockData.clientes[clienteIndex] = { ...MockData.clientes[clienteIndex], ...dadosAtualizados };
                    resolve(MockData.clientes[clienteIndex]);
                } else {
                    resolve(null);
                }
            }, 300);
        });
    },
    
    /**
     * Simula exclusão de um cliente
     * @param {number} id - ID do cliente
     * @returns {boolean} True se excluído com sucesso
     */
    excluirCliente: function(id) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const clienteIndex = MockData.clientes.findIndex(c => c.id === id);
                if (clienteIndex !== -1) {
                    MockData.clientes.splice(clienteIndex, 1);
                    resolve(true);
                } else {
                    resolve(false);
                }
            }, 300);
        });
    }
};

// ===== FUNÇÕES AUXILIARES =====
/**
 * Formata valor monetário para o padrão brasileiro
 * @param {number} valor - Valor numérico
 * @returns {string} Valor formatado (ex: R$ 1.234,56)
 */
function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

/**
 * Formata data para o padrão brasileiro
 * @param {Date|string} data - Data para formatar
 * @returns {string} Data formatada (ex: 25/02/2024)
 */
function formatarData(data) {
    if (typeof data === 'string') {
        return data;
    }
    return data.toLocaleDateString('pt-BR');
}

/**
 * Obtém classe CSS para o status do pedido
 * @param {string} status - Status do pedido
 * @returns {string} Classe CSS correspondente
 */
function getStatusClass(status) {
    const statusClasses = {
        'pendente': 'pendente',
        'concluido': 'concluido',
        'cancelado': 'cancelado',
        'entregando': 'entregando'
    };
    return statusClasses[status] || 'pendente';
}

// Exporta os serviços para uso em outros arquivos
// Em um projeto real, usaríamos módulos ES6 (import/export)
window.DataService = DataService;
window.MockData = MockData;
