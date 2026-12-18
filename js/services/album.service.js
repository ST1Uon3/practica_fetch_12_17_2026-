import { API, STATIC_DB_URL } from "../config/api.config.js";

async function readStaticAlbums() {
    const res = await fetch(STATIC_DB_URL);
    if (!res.ok) throw new Error("Error cargando db.json");
    const db = await res.json();
    return Array.isArray(db.albums) ? db.albums : [];
}

export async function getAllAlbums() {
    try {
        if (API) {
            const res = await fetch(`${API}albums`);
            if (!res.ok) throw new Error("Error cargando álbumes desde API");
            return await res.json();
        }
        return await readStaticAlbums();
    } catch (error) {
        console.error(error);
        return [];
    }
}

export async function getAlbumById(id) {
    try {
        if (API) {
            const res = await fetch(`${API}albums/${id}`);
            if (!res.ok) throw new Error("Álbum no encontrado");
            return await res.json();
        }
        const albums = await readStaticAlbums();
        return albums.find((a) => String(a.id) === String(id)) ?? null;
    } catch (error) {
        console.error(error);
        return null;
    }
}

export async function updateAlbum(id, data) {
    try {
        if (!API) {
            throw new Error("Modo demo estático: no se puede actualizar en GitHub Pages");
        }
        const res = await fetch(`${API}albums/${id}`, {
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

export async function deleteAlbum(id) {
    try {
        if (!API) {
            throw new Error("Modo demo estático: no se puede eliminar en GitHub Pages");
        }
        const res = await fetch(`${API}albums/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error("No se pudo eliminar");
        return true;
    } catch (error) {
        console.error(error);
        return false;
    }
}
