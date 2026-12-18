import {API} from "../config/api.config.js";

export async function getAllAlbums() {
    try {
        const res = await fetch(API + "albums");
        return res.json();
    } catch (error) {
        console.error(error)
    }
}

export async function getAlbumById(id) {
    try {
        const res = await fetch(API + "albums/" + id);
        if (!res.ok) throw new Error("Álbum no encontrado");
        return res.json();
    } catch (error) {
        console.error(error)
    }
}

export async function updateAlbum(id, data) {
    try {
        const res = await fetch(API + "albums/" + id, {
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

export async function deleteAlbum(id) {
    try {
        const res = await fetch(API + "albums/" + id, { method: "DELETE" });
        if (!res.ok) throw new Error("No se pudo eliminar");
        return true;
    } catch (error) {
        console.error(error)
        return false;
    }
}