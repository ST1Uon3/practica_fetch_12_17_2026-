import { API, STATIC_DB_URL } from "../config/api.config.js";

async function readStaticUsers() {
    const res = await fetch(STATIC_DB_URL);
    if (!res.ok) throw new Error("Error cargando db.json");
    const db = await res.json();
    return Array.isArray(db.users) ? db.users : [];
}

export async function getAllUsers() {
    try {
        if (API) {
            const res = await fetch(`${API}users`);
            if (!res.ok) throw new Error("Error cargando usuarios desde API");
            return await res.json();
        }
        return await readStaticUsers();
    } catch (error) {
        console.error(error);
        return [];
    }
}

export async function getUserById(id) {
    try {
        if (API) {
            const res = await fetch(`${API}users/${id}`);
            if (!res.ok) throw new Error("Usuario no encontrado");
            return await res.json();
        }
        const users = await readStaticUsers();
        return users.find((u) => String(u.id) === String(id)) ?? null;
    } catch (error) {
        console.error(error);
        return null;
    }
}

export async function updateUser(id, data) {
    try {
        if (!API) {
            throw new Error("Modo demo estático: no se puede actualizar en GitHub Pages");
        }
        const res = await fetch(`${API}users/${id}`, {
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

export async function deleteUser(id) {
    try {
        if (!API) {
            throw new Error("Modo demo estático: no se puede eliminar en GitHub Pages");
        }
        const res = await fetch(`${API}users/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error("No se pudo eliminar");
        return true;
    } catch (error) {
        console.error(error);
        return false;
    }
}
