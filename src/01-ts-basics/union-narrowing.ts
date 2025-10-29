//! Including this function makes the code not compile
// function printId(id: string | number) {
//     console.log(id.toUpperCase());
// }

function printId(id: string | number) {
    if (typeof id === "string") {
        console.log(id.toUpperCase());
    } else {
        console.log(id);
    }
}

function welcomePeopleArray(x: string[] | string) {
  if (Array.isArray(x)) {
    console.log("Hello, " + x.join(" and "));
  } else {
    console.log("Welcome lone traveler " + x);
  }
}

function welcomePeopleTypeof(x: string[] | string) {
  //* Nesse caso, preciso inverter a condição porque `typeof x === "string[]"`
  //* não é permitido
  if (typeof x === "string") {
    console.log("Welcome lone traveler " + x);
} else {
    console.log("Hello, " + x.join(" and "));
  }
}

printId("123");
printId(123);
console.log("---");
welcomePeopleArray(["Alice", "Bob"]);
welcomePeopleArray("Alice");
console.log("---");
welcomePeopleTypeof(["Alice", "Bob"]);
welcomePeopleTypeof("Alice");
