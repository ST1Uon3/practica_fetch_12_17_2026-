import { API, STATIC_DB_URL } from "../config/api.config.js";

async function readStaticComments() {
    const res = await fetch(STATIC_DB_URL);
    if (!res.ok) throw new Error("Error cargando db.json");
    const db = await res.json();
    return Array.isArray(db.comments) ? db.comments : [];
}

export async function getAllComments() {
    try {
        if (API) {
            const res = await fetch(`${API}comments`);
            if (!res.ok) throw new Error("Error cargando comentarios desde API");
            return await res.json();
        }
        return await readStaticComments();
    } catch (error) {
        console.error(error);
        return [];
    }
}

export async function getCommentById(id) {
    try {
        if (API) {
            const res = await fetch(`${API}comments/${id}`);
            if (!res.ok) throw new Error("Comentario no encontrado");
            return await res.json();
        }
        const comments = await readStaticComments();
        return comments.find((c) => String(c.id) === String(id)) ?? null;
    } catch (error) {
        console.error(error);
        return null;
    }
}

export async function updateComment(id, data) {
    try {
        if (!API) {
            throw new Error("Modo demo estático: no se puede actualizar en GitHub Pages");
        }
        const res = await fetch(`${API}comments/${id}`, {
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

export async function deleteComment(id) {
    try {
        if (!API) {
            throw new Error("Modo demo estático: no se puede eliminar en GitHub Pages");
        }
        const res = await fetch(`${API}comments/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error("No se pudo eliminar");
        return true;
    } catch (error) {
        console.error(error);
        return false;
    }
}
