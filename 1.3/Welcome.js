function welcomeUser(name = "Guest", isMember) {
    if (isMember === true && name === "Guest") {
        console.log("Welcome back, VIP Guest!");
    } else if (isMember === true) {
        console.log(`Welcome back, VIP ${name}!`);
    } else {
        console.log(`Hello and welcome, ${name}!`);
    }
}

// Four different calls
welcomeUser("Sharif", true);     
welcomeUser("Ama", false);        
welcomeUser(undefined, true);     
welcomeUser(undefined, false);    
