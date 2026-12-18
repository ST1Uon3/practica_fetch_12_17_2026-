import { API, STATIC_DB_URL } from "../config/api.config.js";

async function readStaticPhotos() {
    const res = await fetch(STATIC_DB_URL);
    if (!res.ok) throw new Error("Error cargando db.json");
    const db = await res.json();
    return Array.isArray(db.photos) ? db.photos : [];
}

export async function getAllPhotos() {
    try {
        if (API) {
            const res = await fetch(`${API}photos`);
            if (!res.ok) throw new Error("Error cargando fotos desde API");
            return await res.json();
        }
        return await readStaticPhotos();
    } catch (error) {
        console.error(error);
        return [];
    }
}

export async function getPhotoById(id) {
    try {
        if (API) {
            const res = await fetch(`${API}photos/${id}`);
            if (!res.ok) throw new Error("Foto no encontrada");
            return await res.json();
        }
        const photos = await readStaticPhotos();
        return photos.find((p) => String(p.id) === String(id)) ?? null;
    } catch (error) {
        console.error(error);
        return null;
    }
}

export async function updatePhoto(id, data) {
    try {
        if (!API) {
            throw new Error("Modo demo estático: no se puede actualizar en GitHub Pages");
        }
        const res = await fetch(`${API}photos/${id}`, {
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

export async function deletePhoto(id) {
    try {
        if (!API) {
            throw new Error("Modo demo estático: no se puede eliminar en GitHub Pages");
        }
        const res = await fetch(`${API}photos/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error("No se pudo eliminar");
        return true;
    } catch (error) {
        console.error(error);
        return false;
    }
}
