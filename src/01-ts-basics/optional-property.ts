function printName(first: string, last?: string) {
	console.log(first.toUpperCase());

    // with syntactic sugar
	console.log(last?.toUpperCase());
	
	// without syntactic sugar
	if (last !== undefined) {
		console.log(last.toUpperCase());
	}
}

// Both OK
printName("Bob");
console.log("---");
printName("Alice", "Alisson");
