import {
    getAllPhotos,
    getPhotoById,
    updatePhoto,
    deletePhoto,
} from "../services/photo.service.js";

const tbody = document.getElementById("tbody");
const detailsModal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("detailsModal"),
);
const editModal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("editModal"),
);
const editForm = document.getElementById("editForm");

export async function loadPhotos() {
    const photos = await getAllPhotos();
    if (!Array.isArray(photos)) return;

    tbody.innerHTML = "";
    photos.forEach((photo) => {
        tbody.innerHTML += `
        <tr>
            <td>${photo.albumId}</td>
            <td>${photo.id}</td>
            <td>${photo.title}</td>
            <td><a href="${photo.url}" target="_blank">${photo.url}</a></td>
            <td><img src="${photo.thumbnailUrl}" alt="${photo.title}" class="img-thumbnail" style="max-width: 100px;"></td>
            <td class="text-nowrap">
                <div class="d-flex gap-1">
                    <button type="button" class="btn btn-info btn-sm" data-action="details" data-id="${photo.id}">Detalles</button>
                    <button type="button" class="btn btn-warning btn-sm" data-action="edit" data-id="${photo.id}">Editar</button>
                    <button type="button" class="btn btn-danger btn-sm" data-action="delete" data-id="${photo.id}">Eliminar</button>
                </div>
            </td>
        </tr>
        `;
    });
}

async function showDetails(id) {
    const photo = await getPhotoById(id);
    if (!photo) return;

    const set = (key, value) => {
        const el = document.querySelector(`#detailsModal [data-field="${key}"]`);
        if (el) el.textContent = value ?? "";
    };

    set("albumId", photo.albumId);
    set("id", photo.id);
    set("title", photo.title);
    set("url", photo.url);
    set("thumbnailUrl", photo.thumbnailUrl);

    detailsModal.show();
}

async function openEdit(id) {
    const photo = await getPhotoById(id);
    if (!photo) return;

    editForm.elements["id"].value = photo.id;
    editForm.elements["albumId"].value = photo.albumId;
    editForm.elements["title"].value = photo.title;
    editForm.elements["url"].value = photo.url;
    editForm.elements["thumbnailUrl"].value = photo.thumbnailUrl;

    editModal.show();
}

async function saveEdit(event) {
    event.preventDefault();
    const f = editForm.elements;
    const id = f["id"].value;

    const current = await getPhotoById(id);
    if (!current) return;

    const updated = await updatePhoto(id, {
        albumId: Number(f["albumId"].value),
        title: f["title"].value.trim(),
        url: f["url"].value.trim(),
        thumbnailUrl: f["thumbnailUrl"].value.trim(),
    });

    if (updated) {
        editModal.hide();
        loadPhotos();
    }
}

async function removePhoto(id) {
    if (!confirm("¿Seguro que quieres eliminar esta foto?")) return;

    const ok = await deletePhoto(id);
    if (ok) loadPhotos();
}

tbody.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-action]");
    if (!btn) return;

    const { action, id } = btn.dataset;
    if (action === "details") showDetails(id);
    if (action === "edit") openEdit(id);
    if (action === "delete") removePhoto(id);
});

editForm.addEventListener("submit", saveEdit);
