/**
 * ===================================
   SERVIÇO DE DADOS DO RELATÓRIO DE VENDAS
   =================================== 
   
   IMPORTANTE PARA INICIANTES:
   Este arquivo simula uma API real de backend.
   Em um projeto real, estas funções fariam chamadas fetch() para um servidor.
   
   ESTRUTURA PREPARADA PARA BACKEND:
   - Funções async/await para chamadas assíncronas
   - Tratamento de erros com try/catch
   - Retorno de dados no formato JSON
   - Separação clara entre camada de dados e UI
*/

// ===== SERVIÇO DE RELATÓRIO DE VENDAS =====
const RelatorioVendasService = {
    
    /**
     * Obtém todos os dados do relatório de vendas
     * SIMULAÇÃO: Em um projeto real, faria fetch('/api/relatorio-vendas')
     * 
     * @returns {Promise<Array>} Promise com array de produtos
     */
    async getDadosRelatorio() {
        try {
            // Simula tempo de resposta da API (500ms a 1500ms)
            await new Promise(resolve => setTimeout(resolve, Math.random() * 1000 + 500));
            
            // Simula possível erro da API (5% de chance)
            if (Math.random() < 0.05) {
                throw new Error('Erro ao conectar com o servidor');
            }
            
            // Retorna os dados mockados
            return this.getDadosMockados();
            
        } catch (error) {
            console.error('❌ Erro ao buscar dados do relatório:', error);
            throw error; // Propaga o erro para tratamento na UI
        }
    },
    
    /**
     * Obtém um produto específico pelo código
     * SIMULAÇÃO: Em um projeto real, faria fetch(`/api/produtos/${codigo}`)
     * 
     * @param {number} codigo - Código do produto
     * @returns {Promise<Object>} Promise com dados do produto
     */
    async getProdutoPorCodigo(codigo) {
        try {
            // Simula tempo de resposta da API
            await new Promise(resolve => setTimeout(resolve, 300));
            
            // Busca nos dados mockados
            const produtos = this.getDadosMockados();
            const produto = produtos.find(p => p.codigo === codigo);
            
            if (!produto) {
                throw new Error('Produto não encontrado');
            }
            
            return produto;
            
        } catch (error) {
            console.error(`❌ Erro ao buscar produto ${codigo}:`, error);
            throw error;
        }
    },
    
    /**
     * Atualiza um produto existente
     * SIMULAÇÃO: Em um projeto real, faria PUT `/api/produtos/${codigo}`
     * 
     * @param {number} codigo - Código do produto
     * @param {Object} dados - Dados atualizados do produto
     * @returns {Promise<Object>} Promise com produto atualizado
     */
    async atualizarProduto(codigo, dados) {
        try {
            // Simula tempo de resposta da API
            await new Promise(resolve => setTimeout(resolve, 500));
            
            // Em um projeto real, aqui faria a chamada PUT para o backend
            console.log(`📝 Atualizando produto ${codigo}:`, dados);
            
            // Simula sucesso da atualização
            return {
                codigo,
                ...dados,
                atualizadoEm: new Date().toISOString()
            };
            
        } catch (error) {
            console.error(`❌ Erro ao atualizar produto ${codigo}:`, error);
            throw error;
        }
    },
    
    /**
     * Exporta o relatório em diferentes formatos
     * SIMULAÇÃO: Em um projeto real, faria POST `/api/relatorio-vendas/export`
     * 
     * @param {string} formato - Formato de exportação ('csv', 'pdf', 'excel')
     * @returns {Promise<string>} Promise com URL do arquivo gerado
     */
    async exportarRelatorio(formato = 'csv') {
        try {
            // Simula tempo de processamento
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Em um projeto real, aqui geraria o arquivo no servidor
            console.log(`📥 Exportando relatório em formato ${formato}`);
            
            // Simula URL do arquivo gerado
            const urlArquivo = `/downloads/relatorio-vendas-${Date.now()}.${formato}`;
            
            return urlArquivo;
            
        } catch (error) {
            console.error(`❌ Erro ao exportar relatório ${formato}:`, error);
            throw error;
        }
    },
    
    /**
     * DADOS MOCKADOS - Simula o banco de dados
     * IMPORTANTE: Estes dados simulam o que viria do backend
     * Em um projeto real, estes dados viriam do banco de dados
     */
    getDadosMockados() {
        return [
            {
                codigo: 1001,
                nome: "Torta de Chocolate Premium",
                preco: 45.90,
                estoque: 12,
                status: "ativo",
                vendidos: 156,
                categoria: "Tortas Doces",
                dataCadastro: "2024-01-15",
                ultimaVenda: "2024-02-24"
            },
            {
                codigo: 1002,
                nome: "Torta de Morango Fresco",
                preco: 42.50,
                estoque: 8,
                status: "ativo",
                vendidos: 134,
                categoria: "Tortas Doces",
                dataCadastro: "2024-01-16",
                ultimaVenda: "2024-02-25"
            },
            {
                codigo: 1003,
                nome: "Torta de Limão Siciliano",
                preco: 38.00,
                estoque: 3,
                status: "ativo",
                vendidos: 98,
                categoria: "Tortas Cítricas",
                dataCadastro: "2024-01-17",
                ultimaVenda: "2024-02-23"
            },
            {
                codigo: 1004,
                nome: "Torta de Prestígio com Coco",
                preco: 48.75,
                estoque: 15,
                status: "ativo",
                vendidos: 167,
                categoria: "Tortas Doces",
                dataCadastro: "2024-01-18",
                ultimaVenda: "2024-02-25"
            },
            {
                codigo: 1005,
                nome: "Torta de Maracujá Intenso",
                preco: 40.30,
                estoque: 2,
                status: "ativo",
                vendidos: 89,
                categoria: "Tortas Cítricas",
                dataCadastro: "2024-01-19",
                ultimaVenda: "2024-02-24"
            },
            {
                codigo: 1006,
                nome: "Torta Romeu e Julieta Tradicional",
                preco: 44.20,
                estoque: 20,
                status: "ativo",
                vendidos: 201,
                categoria: "Tortas Salgadas",
                dataCadastro: "2024-01-20",
                ultimaVenda: "2024-02-25"
            },
            {
                codigo: 1007,
                nome: "Torta de Ovomaltine Crocante",
                preco: 52.80,
                estoque: 0,
                status: "inativo",
                vendidos: 145,
                categoria: "Tortas Doces",
                dataCadastro: "2024-01-21",
                ultimaVenda: "2024-02-20"
            },
            {
                codigo: 1008,
                nome: "Torta de Frutas Vermelhas",
                preco: 46.90,
                estoque: 6,
                status: "ativo",
                vendidos: 112,
                categoria: "Tortas Doces",
                dataCadastro: "2024-01-22",
                ultimaVenda: "2024-02-24"
            },
            {
                codigo: 1009,
                nome: "Torta de Cenoura com Cobertura",
                preco: 35.50,
                estoque: 9,
                status: "ativo",
                vendidos: 178,
                categoria: "Tortas Doces",
                dataCadastro: "2024-01-23",
                ultimaVenda: "2024-02-25"
            },
            {
                codigo: 1010,
                nome: "Torta de Palmito com Ervas",
                preco: 41.30,
                estoque: 4,
                status: "ativo",
                vendidos: 67,
                categoria: "Tortas Salgadas",
                dataCadastro: "2024-01-24",
                ultimaVenda: "2024-02-23"
            },
            {
                codigo: 1011,
                nome: "Torta de Chocolate Belga",
                preco: 58.90,
                estoque: 7,
                status: "ativo",
                vendidos: 234,
                categoria: "Tortas Doces",
                dataCadastro: "2024-01-25",
                ultimaVenda: "2024-02-25"
            },
            {
                codigo: 1012,
                nome: "Torta de Nozes com Caramelo",
                preco: 47.60,
                estoque: 1,
                status: "ativo",
                vendidos: 89,
                categoria: "Tortas Doces",
                dataCadastro: "2024-01-26",
                ultimaVenda: "2024-02-22"
            },
            {
                codigo: 1013,
                nome: "Torta de Abacaxi com Hortelã",
                preco: 36.80,
                estoque: 11,
                status: "ativo",
                vendidos: 123,
                categoria: "Tortas Cítricas",
                dataCadastro: "2024-01-27",
                ultimaVenda: "2024-02-24"
            },
            {
                codigo: 1014,
                nome: "Torta de Brie com Geleia",
                preco: 43.40,
                estoque: 5,
                status: "ativo",
                vendidos: 78,
                categoria: "Tortas Salgadas",
                dataCadastro: "2024-01-28",
                ultimaVenda: "2024-02-25"
            },
            {
                codigo: 1015,
                nome: "Torta de Coco Queimado",
                preco: 39.90,
                estoque: 0,
                status: "inativo",
                vendidos: 156,
                categoria: "Tortas Doces",
                dataCadastro: "2024-01-29",
                ultimaVenda: "2024-02-18"
            }
        ];
    },
    
    /**
     * Obtém estatísticas do relatório
     * SIMULAÇÃO: Em um projeto real, faria fetch('/api/relatorio-vendas/estatisticas')
     * 
     * @returns {Promise<Object>} Promise com estatísticas
     */
    async getEstatisticas() {
        try {
            // Simula tempo de resposta
            await new Promise(resolve => setTimeout(resolve, 300));
            
            const produtos = this.getDadosMockados();
            
            // Calcula estatísticas
            const estatisticas = {
                totalProdutos: produtos.length,
                produtosAtivos: produtos.filter(p => p.status === 'ativo').length,
                produtosInativos: produtos.filter(p => p.status === 'inativo').length,
                estoqueBaixo: produtos.filter(p => p.estoque < 5).length,
                totalVendas: produtos.reduce((total, p) => total + (p.preco * p.vendidos), 0),
                totalUnidadesVendidas: produtos.reduce((total, p) => total + p.vendidos, 0),
                precoMedio: produtos.reduce((total, p) => total + p.preco, 0) / produtos.length,
                categorias: [...new Set(produtos.map(p => p.categoria))].length
            };
            
            return estatisticas;
            
        } catch (error) {
            console.error('❌ Erro ao buscar estatísticas:', error);
            throw error;
        }
    },
    
    /**
     * Filtra produtos com base em critérios
     * SIMULAÇÃO: Em um projeto real, faria POST '/api/relatorio-vendas/filtrar'
     * 
     * @param {Object} filtros - Critérios de filtro
     * @returns {Promise<Array>} Promise com produtos filtrados
     */
    async filtrarProdutos(filtros) {
        try {
            // Simula tempo de resposta
            await new Promise(resolve => setTimeout(resolve, 400));
            
            let produtos = this.getDadosMockados();
            
            // Aplica filtros
            if (filtros.nome) {
                produtos = produtos.filter(p => 
                    p.nome.toLowerCase().includes(filtros.nome.toLowerCase())
                );
            }
            
            if (filtros.status && filtros.status !== 'todos') {
                produtos = produtos.filter(p => p.status === filtros.status);
            }
            
            if (filtros.precoMin) {
                produtos = produtos.filter(p => p.preco >= filtros.precoMin);
            }
            
            if (filtros.precoMax) {
                produtos = produtos.filter(p => p.preco <= filtros.precoMax);
            }
            
            if (filtros.estoque) {
                produtos = produtos.filter(p => p.estoque >= filtros.estoque);
            }
            
            if (filtros.categoria) {
                produtos = produtos.filter(p => p.categoria === filtros.categoria);
            }
            
            return produtos;
            
        } catch (error) {
            console.error('❌ Erro ao filtrar produtos:', error);
            throw error;
        }
    }
};

// ===== EXPORTAÇÃO DO SERVIÇO =====
// Em um projeto real, este serviço seria importado onde necessário
// Por enquanto, mantemos no escopo global para facilitar o acesso
window.RelatorioVendasService = RelatorioVendasService;
