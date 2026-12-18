import {
    getAllAlbums,
    getAlbumById,
    updateAlbum,
    deleteAlbum,
} from "../services/album.service.js";

const tbody = document.getElementById("tbody");
const detailsModal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("detailsModal"),
);
const editModal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("editModal"),
);
const editForm = document.getElementById("editForm");

export async function loadAlbums() {
    const albums = await getAllAlbums();
    if (!Array.isArray(albums)) return;

    tbody.innerHTML = "";
    albums.forEach((album) => {
        tbody.innerHTML += `
        <tr>
            <td>${album.userId}</td>
            <td>${album.id}</td>
            <td>${album.title}</td>
            <td class="text-nowrap">
                <div class="d-flex gap-1">
                    <button type="button" class="btn btn-info btn-sm" data-action="details" data-id="${album.id}">Detalles</button>
                    <button type="button" class="btn btn-warning btn-sm" data-action="edit" data-id="${album.id}">Editar</button>
                    <button type="button" class="btn btn-danger btn-sm" data-action="delete" data-id="${album.id}">Eliminar</button>
                </div>
            </td>
        </tr>
        `;
    });
}

async function showDetails(id) {
    const album = await getAlbumById(id);
    if (!album) return;

    const set = (key, value) => {
        const el = document.querySelector(`#detailsModal [data-field="${key}"]`);
        if (el) el.textContent = value ?? "";
    };

    set("userId", album.userId);
    set("id", album.id);
    set("title", album.title);

    detailsModal.show();
}

async function openEdit(id) {
    const album = await getAlbumById(id);
    if (!album) return;

    editForm.elements["id"].value = album.id;
    editForm.elements["userId"].value = album.userId;
    editForm.elements["title"].value = album.title;

    editModal.show();
}

async function saveEdit(event) {
    event.preventDefault();
    const f = editForm.elements;
    const id = f["id"].value;

    const current = await getAlbumById(id);
    if (!current) return;

    const updated = await updateAlbum(id, {
        userId: Number(f["userId"].value),
        title: f["title"].value.trim(),
    });

    if (updated) {
        editModal.hide();
        loadAlbums();
    }
}


async function removeAlbum(id) {
    if (!confirm("¿Seguro que quieres eliminar este álbum?")) return;

    const ok = await deleteAlbum(id);
    if (ok) loadAlbums();
}

tbody.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-action]");
    if (!btn) return;

    const { action, id } = btn.dataset;
    if (action === "details") showDetails(id);
    if (action === "edit") openEdit(id);
    if (action === "delete") removeAlbum(id);
});

editForm.addEventListener("submit", saveEdit);
