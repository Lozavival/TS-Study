/**
 * TASK:
 * Define an interface for User and Admin (where Admin extends User).
 * Write a function that takes User | Admin as an argument.
 * Inside the function, use a type guard to check if the user is an Admin and call an admin-only method.
 */

interface User {
    name: string;
    email: string;
}

interface Admin extends User {
    role: "admin";
}

function adminOnlyFunction(): void {
    console.log("Admin-only function called");
}

function handleUser(user: User | Admin): void {
    if ("role" in user && user.role === "admin") {
        adminOnlyFunction();
    } else {
        console.log("Not an admin");
    }
}

// Example usage
const user1: User = {
    name: "John Doe",
    email: "X2BbO@example.com",
}

const user2: Admin = {
    name: "John Doe",
    email: "X2BbO@example.com",
    role: "admin",
}

handleUser(user1);
handleUser(user2);
