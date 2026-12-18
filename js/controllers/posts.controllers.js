import {
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
} from "../services/post.service.js";

const tbody = document.getElementById("tbody");
const detailsModalEl = document.getElementById("detailsModal");
const editModalEl = document.getElementById("editModal");
const detailsModal = bootstrap.Modal.getOrCreateInstance(detailsModalEl);
const editModal = bootstrap.Modal.getOrCreateInstance(editModalEl);
const editForm = document.getElementById("editForm");

export async function loadPosts() {
  const posts = await getAllPosts();

  tbody.innerHTML = posts
    .map(
      (post) => `
        <tr>
            <td>${post.userId}</td>
            <td>${post.id}</td>
            <td>${post.title}</td>
            <td>${post.body}</td>
            <td class="text-nowrap">
                <div class="d-flex gap-1">
                    <button type="button" class="btn btn-info btn-sm" data-action="details" data-id="${post.id}">Detalles</button>
                    <button type="button" class="btn btn-warning btn-sm" data-action="edit" data-id="${post.id}">Editar</button>
                    <button type="button" class="btn btn-danger btn-sm" data-action="delete" data-id="${post.id}">Eliminar</button>
                </div>
            </td>
        </tr>
      `,
    )
    .join("");
}

async function showDetails(id) {
  const post = await getPostById(id);
  if (!post) return;

  const set = (key, value) => {
    const el = detailsModalEl.querySelector(`[data-field="${key}"]`);
    if (!el) {
      console.warn(`[posts] No se encontró [data-field="${key}"] en #detailsModal`);
      return;
    }
    el.textContent = value ?? "";
  };

  set("userId", post.userId);
  set("id", post.id);
  set("title", post.title);
  set("body", post.body);

  detailsModal.show();
}

async function openEdit(id) {
  const post = await getPostById(id);
  if (!post) return;

  editForm.elements["userId"].value = post.userId;
  editForm.elements["id"].value = post.id;
  editForm.elements["title"].value = post.title;
  editForm.elements["body"].value = post.body;

  editModal.show();
}

async function saveEdit(event) {
  event.preventDefault();
  const f = editForm.elements;
  const id = f["id"].value;

  const current = await getPostById(id);
  if (!current) return;

  const updated = await updatePost(id, {
    userId: f["userId"].value,
    id: f["id"].value,
    title: f["title"].value,
    body: f["body"].value,
  });

  if (updated) {
    editModal.hide();
    loadPosts();
  }
}

async function removePost(id) {
  if (!confirm("¿Seguro que quieres eliminar este post?")) return;

  const ok = await deletePost(id);
  if (ok) loadPosts();
}

tbody.addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-action]");
  if (!btn) return;

  const { action, id } = btn.dataset;
  if (action === "details") showDetails(id);
  if (action === "edit") openEdit(id);
  if (action === "delete") removePost(id);
});

editForm.addEventListener("submit", saveEdit);
