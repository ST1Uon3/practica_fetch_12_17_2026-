import {API} from "../config/api.config.js";

export async function getAllPhotos() {
    try {
        const res = await fetch(API + "photos");
        return res.json();
    } catch (error) {
        console.error(error)
    }
}

export async function getPhotoById(id) {
    try {
        const res = await fetch(API + "photos/" + id);
        if (!res.ok) throw new Error("Foto no encontrada");
        return res.json();
    } catch (error) {
        console.error(error)
    }
}

export async function updatePhoto(id, data) {
    try {
        const res = await fetch(API + "photos/" + id, {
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

export async function deletePhoto(id) {
    try {
        const res = await fetch(API + "photos/" + id, { method: "DELETE" });
        if (!res.ok) throw new Error("No se pudo eliminar");
        return true;
    } catch (error) {
        console.error(error)
        return false;
    }
}