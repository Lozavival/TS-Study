/**
 * - Criar duas funções `fetchA` e `fetchB` simuladas com `setTimeout`;
 * - Chamar ambas separadamente e com `Promise.all`;
 * - Medir tempo usando `console.time`;
 */

async function fetchA() {
    return new Promise((resolve) => {
        setTimeout(resolve, 200);
    });
}

async function fetchB() {
    return new Promise((resolve) => {
        setTimeout(resolve, 300);
    });
}

console.time("split");
await fetchA();
await fetchB();
console.timeLog("split");

console.time("together");
await Promise.all([fetchA(), fetchB()]);
console.timeLog("together");
