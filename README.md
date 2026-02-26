# 🎂 Sistema de Vendas de Tortas - Dashboard Administrativo

## 📋 Descrição do Projeto

Este é um projeto **front-end** de um sistema de vendas de tortas estilo mini iFood, desenvolvido com HTML5, CSS3 e JavaScript puro. O projeto foi criado pensando em desenvolvedores iniciantes, com código limpo, bem comentado e organizado seguindo boas práticas.

### 🎯 Objetivo Principal

Criar uma interface de dashboard administrativo completa, preparada para futura integração com backend e banco de dados, demonstrando conceitos importantes de desenvolvimento web moderno.

## 📁 Estrutura de Pastas

```
PROJETO TORTAS 5.0/
├── index.html                 # Página principal do dashboard
├── css/
│   └── styles.css            # Estilos CSS completos e responsivos
├── js/
│   ├── main.js               # Lógica principal da aplicação
│   └── services/
│       └── mockData.js       # Camada de dados simulados (mock)
└── README.md                 # Este arquivo de documentação
```

## 🚀 Como Executar o Projeto

### Passo 1: Baixar o Projeto
1. Clone ou baixe os arquivos do projeto
2. Extraia para uma pasta de sua preferência

### Passo 2: Abrir no Navegador
1. Abra a pasta do projeto
2. Dê duplo clique no arquivo `index.html`
3. O sistema abrirá automaticamente no seu navegador padrão

**Importante:** Não é necessário servidor web para executar este projeto front-end!

## 🎨 Funcionalidades Implementadas

### ✅ Layout Responsivo e Moderno
- Design limpo e profissional
- Totalmente responsivo (funciona em celulares, tablets e desktops)
- Cores vibrantes e agradáveis
- Animações suaves e transições

### ✅ Menu Lateral Expansível
- Sidebar com menu expansível
- Ícones intuitivos
- Funciona em dispositivos móveis
- Animações de abertura/fechamento

### ✅ Cards de Resumo
- **Total de Vendas do Dia**: Mostra o valor total vendido
- **Pedidos Pendentes**: Quantidade de pedidos aguardando
- **Estoque Baixo**: Produtos com pouco estoque
- **Faturamento do Dia**: Receita total do dia

### ✅ Tabela de Pedidos em Tempo Real
- Lista de pedidos recentes
- Colunas: N° Pedido, Cliente, Produto, Quantidade, Status, Data
- Status coloridos (pendente, concluído, cancelado, entregando)
- Botão de atualização

### ✅ Modal de Nova Venda
- Formulário completo para registrar vendas
- Campos: Cliente, Produto, Quantidade, Data de Pagamento, Tipo de Pedido
- Validação de dados
- Feedback visual de sucesso/erro

## 🏗️ Arquitetura do Código

### 📁 Separação de Responsabilidades

O projeto segue uma arquitetura limpa e organizada:

#### 1. **Camada de Apresentação (HTML + CSS)**
- `index.html`: Estrutura semântica da página
- `css/styles.css`: Estilos visuais e responsividade

#### 2. **Camada de Lógica (JavaScript)**
- `js/main.js`: Controlador principal da aplicação
- `js/services/mockData.js`: Camada de dados (será substituída por API)

### 🎯 Boas Práticas Implementadas

#### ✅ Código Limpo e Comentado
```javascript
/**
 * Função principal que inicia a aplicação
 * Executa quando o DOM estiver completamente carregado
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Iniciando Dashboard...');
    // ...
});
```

#### ✅ Nomes Descritivos
- Variáveis com nomes claros: `modalAberto`, `sidebarAberto`
- Funções descritivas: `carregarDadosIniciais()`, `criarLinhaPedido()`
- Classes CSS semânticas: `summary-cards`, `orders-table`

#### ✅ Organização Modular
- Separação lógica dos arquivos
- Funções pequenas e específicas
- Reutilização de código

## 🔮 Preparação para Backend

### 📍 Onde Conectar o Backend

O projeto está **100% preparado** para integração com backend. Veja onde fazer as alterações:

#### 1. **Arquivo: `js/services/mockData.js`**

**Atualmente:** Dados simulados
```javascript
const MockData = {
    summaryData: { totalVendas: 2450.80, ... },
    clientes: [ { id: 1, nome: "Maria Silva", ... } ],
    // ...
};
```

**Futuramente:** Chamadas de API
```javascript
const ApiService = {
    async getSummaryData() {
        const response = await fetch('/api/dashboard/summary');
        return response.json();
    },
    
    async getClientes() {
        const response = await fetch('/api/clientes');
        return response.json();
    },
    // ...
};
```

#### 2. **Endpoints Esperados no Backend**

```javascript
// GET /api/dashboard/summary - Dados dos cards
// GET /api/clientes - Lista de clientes
// GET /api/produtos - Lista de produtos
// GET /api/pedidos - Lista de pedidos
// POST /api/pedidos - Criar novo pedido
// PUT /api/pedidos/:id/status - Atualizar status
```

#### 3. **Estrutura do Banco de Dados Sugerida**

```sql
-- Tabela de Clientes
CREATE TABLE clientes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    telefone VARCHAR(20),
    email VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Produtos
CREATE TABLE produtos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    estoque INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Pedidos
CREATE TABLE pedidos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    cliente_id INT,
    produto_id INT,
    quantidade INT NOT NULL,
    status ENUM('pendente', 'concluido', 'cancelado', 'entregando'),
    tipo_pedido ENUM('entrega', 'retirada'),
    data_pagamento DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id),
    FOREIGN KEY (produto_id) REFERENCES produtos(id)
);
```

## 🎓 Aprendizado - Explicações Didáticas

### 📚 Conceitos Importantes para Iniciantes

#### 1. **DOM (Document Object Model)**
```javascript
// Selecionar elementos do HTML
const elemento = document.getElementById('meuId');
const elementos = document.querySelectorAll('.minhaClasse');

// Modificar conteúdo
elemento.textContent = 'Novo texto';
elemento.innerHTML = '<strong>HTML</strong>';
```

#### 2. **Event Listeners**
```javascript
// Adicionar evento de clique
botao.addEventListener('click', function() {
    console.log('Botão clicado!');
});

// Evento de envio de formulário
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o envio padrão
    // Lógica do formulário
});
```

#### 3. **Async/Await para Chamadas de API**
```javascript
async function carregarDados() {
    try {
        const dados = await DataService.getPedidos();
        console.log(dados);
    } catch (error) {
        console.error('Erro:', error);
    }
}
```

#### 4. **CSS Responsivo**
```css
/* Mobile First */
@media (max-width: 768px) {
    .sidebar {
        transform: translateX(-100%);
    }
    
    .main-content {
        margin-left: 0;
    }
}
```

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Uso no Projeto |
|------------|--------|----------------|
| HTML5 | - | Estrutura semântica |
| CSS3 | - | Estilos e responsividade |
| JavaScript | ES6+ | Lógica da aplicação |
| Font Awesome | 6.0.0 | Ícones |

## 📱 Compatibilidade

- ✅ Chrome (versões recentes)
- ✅ Firefox (versões recentes)
- ✅ Safari (versões recentes)
- ✅ Edge (versões recentes)
- ✅ Navegadores móveis

## 🎨 Personalização

### 🎨 Alterar Cores

No arquivo `css/styles.css`, modifique as variáveis CSS:

```css
:root {
    --primary-color: #ff6b35;    /* Cor principal */
    --secondary-color: #f7931e;  /* Cor secundária */
    --success-color: #28a745;    /* Cor de sucesso */
    /* ... */
}
```

### 📝 Adicionar Novos Campos

1. **No HTML**: Adicione os campos no formulário
2. **No CSS**: Estilize os novos campos
3. **No JavaScript**: Adicione a lógica de processamento

## 🐛 Debug e Testes

### 🛠️ Ferramentas de Debug

1. **Console do Navegador**: Pressione F12
2. **Função de Debug**: Use `debugDados()` no console
3. **Network Tab**: Monitore requisições (quando integrar com backend)

### 🧪 Testes Manuais

1. Teste todos os botões e links
2. Verifique a responsividade (redimensione a janela)
3. Teste o formulário com dados válidos e inválidos
4. Verifique as mensagens de sucesso/erro

## 🚀 Próximos Passos

### 📈 Evoluções Sugeridas

1. **Integração com Backend Real**
   - Substituir mockData.js por chamadas de API
   - Implementar autenticação de usuários
   - Adicionar tratamento de erros robusto

2. **Novas Funcionalidades**
   - Gráficos e relatórios visuais
   - Sistema de notificações
   - Filtros avançados na tabela
   - Exportação de dados (PDF, Excel)

3. **Melhorias Técnicas**
   - Implementar testes automatizados
   - Otimizar performance
   - Adicionar Progressive Web App (PWA)

## 📞 Suporte e Dúvidas

### 🆘 Problemas Comuns

**Pergunta:** O sistema não funciona no meu navegador.
**Resposta:** Verifique se você está usando um navegador moderno (Chrome, Firefox, Safari, Edge) e se o JavaScript está habilitado.

**Pergunta:** Como faço para conectar com meu backend?
**Resposta:** Substitua o arquivo `mockData.js` pelas chamadas reais de API usando `fetch()` ou `axios`.

**Pergunta:** Posso usar este projeto comercialmente?
**Resposta:** Sim! Este projeto é educacional, mas você pode adaptá-lo para uso comercial.

---

## 🎉 Conclusão

Parabéns! Você acaba de criar um sistema web completo e profissional. Este projeto demonstra conceitos importantes de desenvolvimento front-end e está pronto para evoluir para um sistema completo com backend.

Lembre-se: **A prática leva à perfeição!** Continue estudando, modificando o código e, acima de tudo, divirta-se programando! 🚀

---

**Desenvolvido com ❤️ para ajudar desenvolvedores iniciantes a aprender e crescer!**
