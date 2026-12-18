import {
    getAllTodos,
    getTodoById,
    updateTodo,
    deleteTodo,
} from "../services/todo.service.js";

const tbody = document.getElementById("tbody");
const detailsModal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("detailsModal"),
);
const editModal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("editModal"),
);
const editForm = document.getElementById("editForm");

export async function loadTodos() {
    const todos = await getAllTodos();
    if (!Array.isArray(todos)) return;

    tbody.innerHTML = "";
    todos.forEach((todo) => {
        tbody.innerHTML += `
        <tr>
            <td>${todo.userId}</td>
            <td>${todo.id}</td>
            <td>${todo.title}</td>
            <td>${todo.completed ? "Sí" : "No"}</td>
            <td class="text-nowrap">
                <div class="d-flex gap-1">
                    <button type="button" class="btn btn-info btn-sm" data-action="details" data-id="${todo.id}">Detalles</button>
                    <button type="button" class="btn btn-warning btn-sm" data-action="edit" data-id="${todo.id}">Editar</button>
                    <button type="button" class="btn btn-danger btn-sm" data-action="delete" data-id="${todo.id}">Eliminar</button>
                </div>
            </td>
        </tr>
        `;
    });
}

async function showDetails(id) {
    const todo = await getTodoById(id);
    if (!todo) return;

    const set = (key, value) => {
        const el = document.querySelector(`#detailsModal [data-field="${key}"]`);
        if (el) el.textContent = value ?? "";
    };

    set("userId", todo.userId);
    set("id", todo.id);
    set("title", todo.title);
    set("completed", todo.completed ? "Sí" : "No");

    detailsModal.show();
}

async function openEdit(id) {
    const todo = await getTodoById(id);
    if (!todo) return;

    editForm.elements["id"].value = todo.id;
    editForm.elements["userId"].value = todo.userId;
    editForm.elements["title"].value = todo.title;
    editForm.elements["completed"].checked = todo.completed;

    editModal.show();
}

async function saveEdit(event) {
    event.preventDefault();
    const f = editForm.elements;
    const id = f["id"].value;

    const current = await getTodoById(id);
    if (!current) return;

    const updated = await updateTodo(id, {
        userId: Number(f["userId"].value),
        title: f["title"].value.trim(),
        completed: f["completed"].checked,
        thumbnailUrl: f["thumbnailUrl"].value.trim(),
    });

    if (updated) {
        editModal.hide();
        loadTodos();
    }
}

async function removeTodo(id) {
    if (!confirm("¿Seguro que quieres eliminar esta tarea?")) return;

    const ok = await deleteTodo(id);
    if (ok) loadTodos();
}

tbody.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-action]");
    if (!btn) return;

    const { action, id } = btn.dataset;
    if (action === "details") showDetails(id);
    if (action === "edit") openEdit(id);
    if (action === "delete") removeTodo(id);
});

editForm.addEventListener("submit", saveEdit);
