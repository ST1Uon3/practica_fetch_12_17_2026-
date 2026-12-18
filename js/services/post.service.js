import { API, STATIC_DB_URL } from "../config/api.config.js";

async function readStaticPosts() {
    const res = await fetch(STATIC_DB_URL);
    if (!res.ok) throw new Error("Error cargando db.json");
    const db = await res.json();
    return Array.isArray(db.posts) ? db.posts : [];
}

export async function getAllPosts() {
    try {
        if (API) {
            const res = await fetch(`${API}posts`);
            if (!res.ok) throw new Error("Error cargando posts desde API");
            return await res.json();
        }
        return await readStaticPosts();
    } catch (error) {
        console.error(error);
        return [];
    }
}

export async function getPostById(id) {
    try {
        if (API) {
            const res = await fetch(`${API}posts/${id}`);
            if (!res.ok) throw new Error("Post no encontrado");
            return await res.json();
        }
        const posts = await readStaticPosts();
        return posts.find((p) => String(p.id) === String(id)) ?? null;
    } catch (error) {
        console.error(error);
        return null;
    }
}

export async function updatePost(id, data) {
    try {
        if (!API) {
            throw new Error("Modo demo estático: no se puede actualizar en GitHub Pages");
        }
        const res = await fetch(`${API}posts/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("No se pudo actualizar");
        return await res.json();
    } catch (error) {
        console.error(error);
        return null;
    }
}

export async function deletePost(id) {
    try {
        if (!API) {
            throw new Error("Modo demo estático: no se puede eliminar en GitHub Pages");
        }
        const res = await fetch(`${API}posts/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error("No se pudo eliminar");
        return true;
    } catch (error) {
        console.error(error);
        return false;
    }
}
