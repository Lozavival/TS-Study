import fetch from 'node-fetch';

function fetchDataNoAsync() {
    return fetch('https://jsonplaceholder.typicode.com/todos/1')
        .then(response => response.json());
}

async function fetchDataAsync() {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
    const json = await response.json();
    return json;
}

// INCORRETO --> imprime a própria Promise
console.log(fetchDataNoAsync());
console.log(fetchDataAsync());

// CORRETO
fetchDataNoAsync()
    .then(data => console.log(data));

const data = await fetchDataAsync();
console.log(data);
