// Função qualquer que retorne uma Promise
function doSomething() {
    return Promise.resolve();
}

doSomething()
  .then(() => {
    // throw new Error("Something failed");

    console.log("Do this");
  })
  .catch(() => {
    console.error("Do that");
  })
  .then(() => {
    console.log("Do this, no matter what happened before");
  });

/**
 * Output com a exceção:
 * Do that
 * Do this, no matter what happened before
 * 
 * Output sem a exceção:
 * Do this
 * Do this, no matter what happened before
 */
