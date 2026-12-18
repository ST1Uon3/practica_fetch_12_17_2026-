import { getAllPosts } from "../services/post.service.js";

export async function loadPosts() {
    const tbody = document.getElementById('tbody');
    const posts = await getAllPosts();

    posts.forEach(post => {
        tbody.innerHTML += `
        <tr>
            <td>${post.userId}</td>
            <td>${post.id}</td>
            <td>${post.title}</td>
            <td>${post.body}</td>
            <td>
            <a href="" class="btn btn-info btn-sm">Detalles</a>
            <a href="" class="btn btn-warning btn-sm">Editar</a>
            <a href="" class="btn btn-danger btn-sm">Eliminar</a>
            </td>
        </tr>
        `;
    });
}
