/**
 * - Refazer o exercício anterior com async/await
 */

import fetch from "node-fetch";

interface User {
    id: number;
    name: string;
    username: string;
    email: string;
}

async function getUserId(username: string) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users?username=${username}`);
    const data = await response.json() as User[];
    if (data.length === 0) {
        throw new Error("User not found");
    }
    return data[0]!.id;
}

async function getPostsfromUser(userId: number) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
    const data = await response.json();
    return data;
}

const userId = await getUserId("Bret");
const posts = await getPostsfromUser(userId);
console.log(posts);
