import {API} from "../config/api.config.js";

export async function getAllTodos() {
    try {
        const res = await fetch(API + "todos");
        return res.json();
    } catch (error) {
        console.error(error)
    }
}

export async function getTodoById(id) {
    try {
        const res = await fetch(API + "todos/" + id);
        if (!res.ok) throw new Error("Tarea no encontrada");
        return res.json();
    } catch (error) {
        console.error(error)
    }
}

export async function updateTodo(id, data) {
    try {
        const res = await fetch(API + "todos/" + id, {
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

export async function deleteTodo(id) {
    try {
        const res = await fetch(API + "todos/" + id, { method: "DELETE" });
        if (!res.ok) throw new Error("No se pudo eliminar");
        return true;
    } catch (error) {
        console.error(error)
        return false;
    }
}