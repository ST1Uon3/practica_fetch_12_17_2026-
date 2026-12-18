import {API} from "../config/api.config.js";

export async function getAllComments() {
    try {
        const res = await fetch(API + "comments");
        return res.json();
    } catch (error) {
        console.error(error)
    }
}

export async function getCommentById(id) {
    try {
        const res = await fetch(API + "comments/" + id);
        if (!res.ok) throw new Error("Comentario no encontrado");
        return res.json();
    } catch (error) {
        console.error(error)
    }
}

export async function updateComment(id, data) {
    try {
        const res = await fetch(API + "comments/" + id, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error("No se pudo actualizar");
        return res.json();
    } catch (error) {
        console.error(error)
    }
}

export async function deleteComment(id) {
    try {
        const res = await fetch(API + "comments/" + id, { method: "DELETE" });
        if (!res.ok) throw new Error("No se pudo eliminar");
        return true;
    } catch (error) {
        console.error(error)
        return false;
    }
}