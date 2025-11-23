re# HULL IA 🚀

> Dashboard de produtividade inteligente com IA integrada ao fluxo natural de trabalho

## 📋 Sobre o Projeto

HULL IA é um dashboard de produtividade revolucionário que integra Inteligência Artificial de forma natural e sem fricção ao seu dia a dia. Desenvolvido para eliminar barreiras entre você e suas metas, o HULL IA auxilia em diferentes áreas da sua vida: estudos, projetos profissionais e organização pessoal.

## ✨ Funcionalidades Principais

### 🎯 Áreas de Atuação
- **📚 Escola**: Gerenciamento de provas, estudos e pressão acadêmica
- **💼 Projetos/Startup**: Organização de tarefas, planejamento e execução
- **🏠 Vida Pessoal**: Rotinas, hábitos e organização do dia a dia

### 🤖 Recursos da IA
- Chat inteligente com histórico de conversas
- Upload de arquivos e imagens
- Respostas contextualizadas e personalizadas
- Interface minimalista inspirada em ferramentas modernas
- Integração zero-friction com seu fluxo de trabalho

## 🛠️ Tecnologias Utilizadas

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Firebase
  - Authentication (Login com Google)
  - Firestore Database
  - Storage (para uploads)
- **IA**: Google Gemini API
- **Hospedagem**: Firebase Hosting

## 🎨 Design

### Paleta de Cores
- **Verde com degradê**: Identidade visual principal
- **Verde claro**: Botões de ação
- **Preto/Verde escuro**: Degradê de fundo
- **Branco**: Textos e elementos de contraste
- **Cinza**: Caixas de mensagens do usuário

### Características
- Interface limpa e moderna
- Bordas arredondadas
- Transições suaves
- Responsivo e adaptável

## 🚀 Como Começar

### Pré-requisitos
- Node.js instalado
- Conta no Firebase
- API Key do Google Gemini

### Instalação

1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/hull-ia.git
cd hull-ia
```

2. Instale as dependências
```bash
npm install
```

3. Configure as variáveis de ambiente
```bash
# Crie um arquivo .env na raiz do projeto
GEMINI_API_KEY=sua_api_key_aqui
```

4. Configure o Firebase
- Crie um projeto no [Firebase Console](https://console.firebase.google.com/)
- Ative Authentication (Google Sign-in)
- Ative Firestore Database
- Ative Storage
- Copie as credenciais para o arquivo de configuração

5. Inicie o projeto
```bash
npm start
```

## 📱 Estrutura do Projeto

```
hull-ia/
├── public/
│   ├── index.html          # Página inicial (landing page)
│   ├── auth.html           # Página de login/cadastro
│   ├── dashboard.html      # Interface do chat
│   ├── css/
│   │   └── styles.css      # Estilos globais
│   ├── js/
│   │   ├── main.js         # Lógica principal
│   │   ├── auth.js         # Autenticação
│   │   └── chat.js         # Funcionalidades do chat
│   └── assets/
│       └── logo.png        # Logo do projeto
├── firebase.json           # Configuração do Firebase
├── .env                    # Variáveis de ambiente
├── package.json
└── README.md
```

## 🔐 Autenticação

O HULL IA oferece duas formas de autenticação:
1. **Login tradicional**: E-mail e senha
2. **Login com Google**: Autenticação rápida e segura

## 💡 Como Usar

1. **Acesse a landing page** e clique em "Começe Agora" ou "Experimente o HULL"
2. **Faça login** com sua conta Google ou crie uma conta
3. **Inicie uma conversa** com a IA digitando sua mensagem
4. **Upload de arquivos**: Use o botão "+" para anexar documentos ou imagens
5. **Gerencie seus chats**: Acesse conversas anteriores na barra lateral

## 🎯 Roadmap

- [x] Landing page
- [x] Sistema de autenticação
- [x] Interface de chat
- [x] Integração com Gemini API
- [ ] Upload de múltiplos arquivos
- [ ] Temas personalizáveis
- [ ] Modo escuro/claro
- [ ] Aplicativo mobile
- [ ] Integração com Google Calendar
- [ ] Notificações push

## 🤝 Contribuindo

Contribuições são sempre bem-vindas! Sinta-se à vontade para:

1. Fazer um Fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abrir um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👥 Autores

- **Seu Nome** - *Desenvolvedor Principal* - [@seu-usuario](https://github.com/seu-usuario)

## 📧 Contato

Para dúvidas, sugestões ou feedback:
- Email: seu-email@exemplo.com
- LinkedIn: [Seu Perfil](https://linkedin.com/in/seu-perfil)

## 🙏 Agradecimentos

- Google Gemini pela API de IA
- Firebase pela infraestrutura
- Claude AI pela inspiração no design
- Comunidade open-source

---

**HULL IA** - Produtividade inteligente, sem fricção. 🌟