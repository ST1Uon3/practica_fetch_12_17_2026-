import {
    getAllComments,
    getCommentById,
    updateComment,
    deleteComment,
} from "../services/comment.service.js";

const tbody = document.getElementById("tbody");
const detailsModal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("detailsModal"),
);
const editModal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("editModal"),
);
const editForm = document.getElementById("editForm");

export async function loadComments() {
    const comments = await getAllComments();
    if (!Array.isArray(comments)) return;

    tbody.innerHTML = "";
    comments.forEach((comment) => {
        tbody.innerHTML += `
        <tr>
            <td>${comment.postId}</td>
            <td>${comment.id}</td>
            <td>${comment.name}</td>
            <td>${comment.email}</td>
            <td class="text-nowrap">
                <div class="d-flex gap-1">
                    <button type="button" class="btn btn-info btn-sm" data-action="details" data-id="${comment.id}">Detalles</button>
                    <button type="button" class="btn btn-warning btn-sm" data-action="edit" data-id="${comment.id}">Editar</button>
                    <button type="button" class="btn btn-danger btn-sm" data-action="delete" data-id="${comment.id}">Eliminar</button>
                </div>
            </td>
        </tr>
        `;
    });
}

async function showDetails(id) {
    const comment = await getCommentById(id);
    if (!comment) return;

    const set = (key, value) => {
        const el = document.querySelector(`#detailsModal [data-field="${key}"]`);
        if (el) el.textContent = value ?? "";
    };

    set("postId", comment.postId);
    set("id", comment.id);
    set("name", comment.name);
    set("email", comment.email);
    set("body", comment.body);

    detailsModal.show();
}

async function openEdit(id) {
    const comment = await getCommentById(id);
    if (!comment) return;

    editForm.elements["id"].value = comment.id;
    editForm.elements["postId"].value = comment.postId;
    editForm.elements["name"].value = comment.name;
    editForm.elements["email"].value = comment.email;
    editForm.elements["body"].value = comment.body ?? "";

    editModal.show();
}

async function saveEdit(event) {
    event.preventDefault();
    const f = editForm.elements;
    const id = f["id"].value;

    const current = await getCommentById(id);
    if (!current) return;

    const updated = await updateComment(id, {
        postId: Number(f["postId"].value),
        name: f["name"].value.trim(),
        email: f["email"].value.trim(),
        body: f["body"].value.trim(),
    });

    if (updated) {
        editModal.hide();
        loadComments();
    }
}

async function removeComment(id) {
    if (!confirm("¿Seguro que quieres eliminar este comentario?")) return;

    const ok = await deleteComment(id);
    if (ok) loadComments();
}

tbody.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-action]");
    if (!btn) return;

    const { action, id } = btn.dataset;
    if (action === "details") showDetails(id);
    if (action === "edit") openEdit(id);
    if (action === "delete") removeComment(id);
});

editForm.addEventListener("submit", saveEdit);
