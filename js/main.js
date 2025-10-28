const semana = document.getElementById("semana");
const diaSemana = [...document.getElementsByClassName("dia")];
const ulListaItens = [...document.getElementsByClassName("lista-itens")];
const modal = document.getElementById("modal-overlay");
const btnAddItem = document.getElementById("btn-add-form");
const novaTarefa = document.getElementById("input-novo-item");
const selectDiaSemana = document.querySelector("select");
const btnsAdd = [...document.getElementsByClassName("btn-add")];
const editContainer = document.getElementById("editContainer");
const editInput = document.getElementById("editInput");
let editDiaSemana = null;

// Drag & Drop
let draggedItem = null;

let tarefas = {
    "segunda": [],
    "terca": [],
    "quarta": [],
    "quinta": [],
    "sexta": [],
    "sabado": [],
    "domingo": [],
};

// Recuperar dados do localStorage
function recuperarDados() {
    Object.keys(tarefas).forEach((key) => {
        let valueKey = localStorage.getItem(key);
        tarefas[key] = JSON.parse(valueKey) ?? [];
        tarefas[key].forEach((obj) => {
            criarTarefa(obj.nomeTarefa, key, obj.isCheck, false);
        });
    });
}
recuperarDados();

// Mostrar modal
btnsAdd.forEach((btn, idx) => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();
        mostraModal(idx);
        cancelarEditTarefa();
    });
});

function mostraModal(indexDia) {
    modal.style.display = "flex";
    selectDiaSemana.selectedIndex = indexDia;
}

// Adicionar tarefa
btnAddItem.addEventListener("click", (e) => {
    e.preventDefault();
    let nomeNovaTarefa = novaTarefa.value.trim();
    let diaNovaTarefa = selectDiaSemana.value;
    if(!nomeNovaTarefa) {
        alert("Por favor, insira um nome para a tarefa");
        return;
    }
    criarTarefa(nomeNovaTarefa, diaNovaTarefa, false, true);
    modal.style.display = "none";
    novaTarefa.value = "";
});

// Criar tarefa
function criarTarefa(nome, dia, isCheck, salvar) {
    const ul = document.getElementById(dia).querySelector(".lista-itens");
    const li = document.createElement("li");
    li.className = "li-tarefas";
    li.setAttribute("draggable", true);
    li.setAttribute("dia-semana", dia);

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = isCheck;
    check.addEventListener("change", () => toggleCheck(li, dia));
    li.appendChild(check);

    const p = document.createElement("p");
    p.className = "nome-tarefa";
    if(isCheck) p.classList.add("checked");
    p.textContent = nome;
    li.appendChild(p);

    const editBtn = document.createElement("i");
    editBtn.className = "fas fa-edit";
    editBtn.addEventListener("click", () => criarCaixaEditar(li));
    li.appendChild(editBtn);

    const delBtn = document.createElement("i");
    delBtn.className = "fas fa-trash-alt";
    delBtn.addEventListener("click", () => deletarTarefa(li, dia));
    li.appendChild(delBtn);

    // Drag events
    li.addEventListener("dragstart", () => { draggedItem = li; });
    li.addEventListener("dragend", () => { draggedItem = null; });

    ul.appendChild(li);

    if(salvar) salvarLocal(dia, nome);
}

// Toggle check
function toggleCheck(li, dia) {
    li.querySelector(".nome-tarefa").classList.toggle("checked");
    const index = [...li.parentElement.children].indexOf(li);
    tarefas[dia][index].isCheck = li.querySelector("input").checked;
    updateLocal(dia);
}

// Editar
function criarCaixaEditar(li) {
    editContainer.style.display = "flex";
    const rect = li.getBoundingClientRect();
    editContainer.style.top = `${rect.top + window.scrollY}px`;
    editContainer.style.left = `${rect.left}px`;
    editDiaSemana = li;
    editInput.value = li.querySelector(".nome-tarefa").textContent;
}

function editar() {
    if(!editInput.value.trim()) return alert("Digite o nome da tarefa");
    const p = editDiaSemana.querySelector(".nome-tarefa");
    p.textContent = editInput.value;
    const dia = editDiaSemana.getAttribute("dia-semana");
    const index = [...editDiaSemana.parentElement.children].indexOf(editDiaSemana);
    tarefas[dia][index].nomeTarefa = editInput.value;
    updateLocal(dia);
    cancelarEditTarefa();
}

function cancelar() { cancelarEditTarefa(); }
function cancelarEditTarefa() { editContainer.style.display = "none"; }

// Deletar
function deletarTarefa(li, dia) {
    const index = [...li.parentElement.children].indexOf(li);
    tarefas[dia].splice(index,1);
    li.remove();
    updateLocal(dia);
}

// LocalStorage
function salvarLocal(dia, nome) {
    tarefas[dia].push({nomeTarefa:nome, isCheck:false});
    updateLocal(dia);
}
function updateLocal(dia) {
    localStorage.setItem(dia, JSON.stringify(tarefas[dia]));
}

// Modal fechar
document.querySelector(".close").addEventListener("click", () => modal.style.display = "none");
window.addEventListener("click", e => { if(e.target == modal) modal.style.display = "none"; });

// Drag & Drop dias
const diasUL = [...document.querySelectorAll(".lista-itens")];
diasUL.forEach(ul => {
    ul.addEventListener("dragover", e => e.preventDefault());
    ul.addEventListener("drop", function(e){
        if(draggedItem) {
            const oldDia = draggedItem.getAttribute("dia-semana");
            const newDia = this.parentElement.id;
            this.appendChild(draggedItem);
            draggedItem.setAttribute("dia-semana", newDia);
            const indexOld = tarefas[oldDia].findIndex(t => t.nomeTarefa === draggedItem.querySelector(".nome-tarefa").textContent);
            const [movedTask] = tarefas[oldDia].splice(indexOld,1);
            tarefas[newDia].push(movedTask);
            updateLocal(oldDia);
            updateLocal(newDia);
        }
    });
});

// Tema claro/escuro
const body = document.body;
const themeBtn = document.createElement("button");
themeBtn.textContent = "🌙";
themeBtn.id = "themeBtn";
themeBtn.style.position = "fixed";
themeBtn.style.bottom = "10px";
themeBtn.style.right = "10px";
themeBtn.style.padding = "10px";
themeBtn.style.borderRadius = "50%";
themeBtn.style.cursor = "pointer";
themeBtn.style.zIndex = 1000;
document.body.appendChild(themeBtn);

themeBtn.addEventListener("click", () => {
    body.classList.toggle("dark");
    themeBtn.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
});
