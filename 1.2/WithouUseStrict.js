x = 10; // Allowed (creates a global variable accidentally)
console.log(x);

function test() {
    y = 20; // Also becomes a global variable
}

test();
console.log(y);
