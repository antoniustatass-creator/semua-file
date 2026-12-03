
class Sapaan3159 {
    sapa3159(...args) {
        if (args.length === 1) {
            console.log(`Halo, ${args[0]}!`);
        } else if (args.length === 2) {
            console.log(`Halo, ${args[0]}! Selamat ${args[1]}.`);
        } else {
            console.log("Terlalu banyak informasi.");
        }
    }
}

const sapaan3159 = new Sapaan3159();

sapaan3159.sapa3159("Dina");
sapaan3159.sapa3159("Dina", "pagi");
sapaan3159.sapa3159("Dina", "pagi", "cerah");
