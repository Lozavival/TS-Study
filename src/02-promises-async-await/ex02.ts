/**
 * - Criar duas Promises que dependem uma da outra
 * - Fazer só em .then, sem usar async/await
 */

import fetch from "node-fetch";

interface User {
    id: number;
    name: string;
    username: string;
    email: string;
}

function getUserId(username: string) {
    return fetch(`https://jsonplaceholder.typicode.com/users?username=${username}`)
        .then(response => response.json() as Promise<User[]>)
        .then(data => {
            if (data.length === 0) {
                throw new Error("User not found");
            }
            return data[0]!.id;
        });
}

function getPostsfromUser(userId: number) {
    return fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
        .then(response => response.json());
}

getUserId("Bret")
    .then(getPostsfromUser)
    .then(data => console.log(data))
    .catch(() => console.log("User not found"));
