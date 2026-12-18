import { getAllUsers } from "../services/user.service.js";

export async function loadUsers() {
    const tbody = document.getElementById('tbody');
    const users = await getAllUsers();

    users.forEach(user => {
        tbody.innerHTML += `
        <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.address}</td>
            <td>
            <a href="" class="btn btn-info btn-sm">Detalles</a>
            <a href="" class="btn btn-warning btn-sm">Editar</a>
            <a href="" class="btn btn-danger btn-sm">Eliminar</a>
            </td>
        </tr>
        `;
    });
}
