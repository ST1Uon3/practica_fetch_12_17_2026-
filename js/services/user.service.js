import {API} from "../config/api.config.js";

export async function getAllUsers() {
    try {
        const res = await fetch(API + "users");
        return res.json();
    } catch (error) {
        console.error(error)
    }
}