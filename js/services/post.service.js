import {API} from "../config/api.config.js";

export async function getAllPosts() {
    try {
        const res = await fetch(API + "posts");
        return res.json();
    } catch (error) {
        console.error(error)
    }
}

export async function getPostById(id) {
    try {
        const res = await fetch(API + "posts/" + id);
        if (!res.ok) throw new Error("Post no encontrado");
        return res.json();
    } catch (error) {
        console.error(error)
    }
}

export async function updatePost(id, data) {
    try {
        const res = await fetch(API + "posts/" + id, {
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

export async function deletePost(id) {
    try {
        const res = await fetch(API + "posts/" + id, { method: "DELETE" });
        if (!res.ok) throw new Error("No se pudo eliminar");
        return true;
    } catch (error) {
        console.error(error)
        return false;
    }
}