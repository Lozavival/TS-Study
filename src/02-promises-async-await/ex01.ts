/**
 * - Criar uma função `getUser(id)` que retorna uma Promise falsa com
 * `setTimeout`, simulando requisição;
 * - Chamar `getUser(10).then(...).catch(...)`;
 */

function getUserUndefined(id: number) {
    return new Promise((resolve) => {
        setTimeout(resolve, 700);
        if (id === 10) {
            resolve({ id, name: "John Doe" });
        }
    });
}

function getUserReject(id: number) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id === 10) {
                resolve({ id, name: "John Doe" });
            } else {
                reject();
            }
        }, 700);
    });
}

getUserUndefined(10)
    .then(data => console.log("1-", data))
    .catch(() => console.log("1- User not found"));
// { id: 10, name: 'John Doe' }

getUserUndefined(20)
    .then(data => console.log("2-", data))
    .catch(() => console.log("2- User not found"));
// undefined

getUserReject(10)
    .then(data => console.log("3-", data))
    .catch(() => console.log("3- User not found"));
// { id: 10, name: 'John Doe' }

getUserReject(20)
    .then(data => console.log("4-", data))
    .catch(() => console.log("4- User not found"));
// User not found