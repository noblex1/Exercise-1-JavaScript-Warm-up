"use strict";

x = 10; // ❌ ReferenceError: x is not defined
console.log(x);

function test() {
    y = 20; // ❌ ReferenceError: y is not defined
}

test();
console.log(y);
