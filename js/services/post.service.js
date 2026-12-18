import {API} from "../config/api.config.js";

export async function getAllPosts() {
    try {
        const res = await fetch(API + "posts");
        return res.json();
    } catch (error) {
        console.error(error)
    }
}