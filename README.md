# Cronos - ToDo List Interativa

## Descrição

**Cronos** é uma aplicação de gerenciamento de tarefas semanal, pensada para organizar o seu tempo, estabelecer metas e evoluir diariamente.

O projeto combina **interatividade, design moderno e responsividade**, permitindo que o usuário crie, edite, conclua e organize tarefas em cada dia da semana de forma intuitiva.

O **tema do projeto** é inspirado em cores suaves e verdes, transmitindo tranquilidade e produtividade, e inclui suporte a **modo escuro** para maior conforto visual.

---

## Funcionalidades

1. **Adicionar tarefas**

   * Insira novas tarefas em qualquer dia da semana via modal interativo.
   * Escolha o dia específico para a tarefa.

2. **Editar tarefas**

   * Modifique o nome da tarefa facilmente clicando no ícone de editar.

3. **Excluir tarefas**

   * Remova tarefas concluídas ou desnecessárias com o ícone de lixeira.

4. **Marcar tarefas como concluídas**

   * Use checkboxes para marcar tarefas realizadas.
   * Tarefas concluídas são riscas e mudam de cor para melhor visualização.

5. **Drag-and-drop (arrastar e soltar)**

   * Mova tarefas entre os dias da semana facilmente (incluído na última versão).

6. **Tema claro e escuro**

   * Alternância automática ou manual para facilitar o uso em diferentes ambientes.

7. **Responsividade total**

   * Layout otimizado para **desktop, tablet e celular**.
   * Modal, listas e botões ajustam-se ao tamanho da tela.

8. **Persistência de dados com LocalStorage**

   * Todas as tarefas permanecem salvas mesmo após fechar o navegador.

9. **Design moderno e animado**

   * Botões, listas e footer possuem animações suaves.
   * Footer com logo giratório, hover nos botões e cards com leve animação ao passar o mouse.

---

## Tecnologias Utilizadas

* **HTML5**: Estrutura semântica e acessível.
* **CSS3**: Estilização moderna com variáveis CSS, flexbox, animações e media queries.
* **JavaScript (Vanilla JS)**:

  * Gerenciamento de tarefas, CRUD (Create, Read, Update, Delete)
  * Modal interativo
  * Drag-and-drop
  * LocalStorage para persistência de dados.
* **Font Awesome**: Ícones de edição e exclusão.
* **Google Fonts**: Fonte Open Sans.

---

## Estrutura do Projeto

```
Cronos-todolist/
│
├─ index.html          # Página principal
├─ css/
│   ├─ reset.css       # Reset de estilos
│   └─ style.css       # Estilos do projeto (tema claro/escuro, responsividade)
├─ js/
│   └─ main.js         # Lógica do CRUD, modal e LocalStorage
└─ img/
    ├─ header.svg      # Logo do header
    └─ logo1.svg       # Logo do footer
```

---

## Como Usar

1. Abra o arquivo `index.html` no navegador.
2. Clique no botão `+` em qualquer dia da semana para adicionar uma nova tarefa.
3. Preencha o nome da tarefa e confirme o dia no modal.
4. Edite ou exclua tarefas usando os ícones correspondentes.
5. Marque tarefas como concluídas usando o checkbox.
6. Alterne para **tema escuro** se desejar.
7. As tarefas ficam salvas automaticamente no navegador.

---

## Responsividade

O layout se ajusta para:

* **Desktop:** visual completo, com todos os dias lado a lado.
* **Tablet:** colunas levemente ajustadas, mantendo usabilidade.
* **Mobile:** cada dia da semana ocupa 90% da tela, listas ajustáveis, modal adaptado.

---

## Funcionalidades Extras (Última Versão)

* Drag-and-drop entre dias da semana.
* Animações suaves ao adicionar, editar ou excluir tarefas.
* Footer com logo animado girando.
* Botões com hover e transições modernas.

---

## Autor

**Alessandra Cardozo** – 2025
[LinkedIn](https://www.linkedin.com/in/alessandra-cardozo-dos-santos-pcd-634529158/)

---


