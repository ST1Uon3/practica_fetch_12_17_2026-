import { getAllUsers, getUserById, updateUser, deleteUser } from "../services/user.service.js";

const tbody = document.getElementById('tbody');
const detailsModal = bootstrap.Modal.getOrCreateInstance(document.getElementById('detailsModal'));
const editModal = bootstrap.Modal.getOrCreateInstance(document.getElementById('editModal'));
const editForm = document.getElementById('editForm');

export async function loadUsers() {
    const users = await getAllUsers();

    tbody.innerHTML = "";
    users.forEach(user => {
        tbody.innerHTML += `
        <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.address.street}, ${user.address.city}</td>
            <td>
            <button type="button" class="btn btn-info btn-sm" data-action="details" data-id="${user.id}">Detalles</button>
            <button type="button" class="btn btn-warning btn-sm" data-action="edit" data-id="${user.id}">Editar</button>
            <button type="button" class="btn btn-danger btn-sm" data-action="delete" data-id="${user.id}">Eliminar</button>
            </td>
        </tr>
        `;
    });
}

async function showDetails(id) {
    const user = await getUserById(id);
    if (!user) return;

    const set = (key, value) => {
        document.querySelector(`[data-field="${key}"]`).textContent = value;
    };

    set("id", user.id);
    set("name", user.name);
    set("username", user.username);
    set("email", user.email);
    set("phone", user.phone);
    set("website", user.website);
    set("address", `${user.address.street}, ${user.address.suite}, ${user.address.city} (${user.address.zipcode})`);
    set("company", `${user.company.name} - ${user.company.catchPhrase}`);

    detailsModal.show();
}

async function openEdit(id) {
    const user = await getUserById(id);
    if (!user) return;

    editForm.elements["id"].value = user.id;
    editForm.elements["name"].value = user.name;
    editForm.elements["username"].value = user.username;
    editForm.elements["email"].value = user.email;
    editForm.elements["phone"].value = user.phone;
    editForm.elements["website"].value = user.website;
    editForm.elements["street"].value = user.address.street;
    editForm.elements["suite"].value = user.address.suite;
    editForm.elements["city"].value = user.address.city;
    editForm.elements["zipcode"].value = user.address.zipcode;

    editModal.show();
}

async function saveEdit(event) {
    event.preventDefault();
    const f = editForm.elements;
    const id = f["id"].value;

    const current = await getUserById(id);
    if (!current) return;

    const updated = await updateUser(id, {
        name: f["name"].value,
        username: f["username"].value,
        email: f["email"].value,
        phone: f["phone"].value,
        website: f["website"].value,
        address: {
            ...current.address,
            street: f["street"].value,
            suite: f["suite"].value,
            city: f["city"].value,
            zipcode: f["zipcode"].value
        }
    });

    if (updated) {
        editModal.hide();
        loadUsers();
    }
}

async function removeUser(id) {
    if (!confirm("¿Seguro que quieres eliminar este usuario?")) return;

    const ok = await deleteUser(id);
    if (ok) loadUsers();
}

tbody.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-action]');
    if (!btn) return;

    const { action, id } = btn.dataset;
    if (action === "details") showDetails(id);
    if (action === "edit") openEdit(id);
    if (action === "delete") removeUser(id);
});

editForm.addEventListener('submit', saveEdit);