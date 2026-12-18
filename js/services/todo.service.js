import { API, STATIC_DB_URL } from "../config/api.config.js";

async function readStaticTodos() {
    const res = await fetch(STATIC_DB_URL);
    if (!res.ok) throw new Error("Error cargando db.json");
    const db = await res.json();
    return Array.isArray(db.todos) ? db.todos : [];
}

export async function getAllTodos() {
    try {
        if (API) {
            const res = await fetch(`${API}todos`);
            if (!res.ok) throw new Error("Error cargando tareas desde API");
            return await res.json();
        }
        return await readStaticTodos();
    } catch (error) {
        console.error(error);
        return [];
    }
}

export async function getTodoById(id) {
    try {
        if (API) {
            const res = await fetch(`${API}todos/${id}`);
            if (!res.ok) throw new Error("Tarea no encontrada");
            return await res.json();
        }
        const todos = await readStaticTodos();
        return todos.find((t) => String(t.id) === String(id)) ?? null;
    } catch (error) {
        console.error(error);
        return null;
    }
}

export async function updateTodo(id, data) {
    try {
        if (!API) {
            throw new Error("Modo demo estático: no se puede actualizar en GitHub Pages");
        }
        const res = await fetch(`${API}todos/${id}`, {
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

export async function deleteTodo(id) {
    try {
        if (!API) {
            throw new Error("Modo demo estático: no se puede eliminar en GitHub Pages");
        }
        const res = await fetch(`${API}todos/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error("No se pudo eliminar");
        return true;
    } catch (error) {
        console.error(error);
        return false;
    }
}
