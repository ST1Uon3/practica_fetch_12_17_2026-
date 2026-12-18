import { API, STATIC_DB_URL } from "../config/api.config.js";


export async function getAllUsers() {
    try {
        if (API) {
            const res = await fetch(`${API}users`);
            if (!res.ok) throw new Error("Error cargando usuarios desde API");
            return await res.json();
        }

        const res = await fetch(STATIC_DB_URL);
        if (!res.ok) throw new Error("Error cargando db.json");
        const db = await res.json();
        return db.users ?? [];
    } catch (error) {
        console.error(error);
        return [];
    }
}

export async function getUserById(id) {
    try {
        const res = await fetch(API + "users/" + id);
        if (!res.ok) throw new Error("Usuario no encontrado");
        return res.json();
    } catch (error) {
        console.error(error);
    }
}

export async function updateUser(id, data) {
    try {
        const res = await fetch(API + "users/" + id, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("No se pudo actualizar");
        return res.json();
    } catch (error) {
        console.error(error);
    }
}

export async function deleteUser(id) {
    try {
        const res = await fetch(API + "users/" + id, { method: "DELETE" });
        if (!res.ok) throw new Error("No se pudo eliminar");
        return true;
    } catch (error) {
        console.error(error);
        return false;
    }
}
