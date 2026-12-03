class KalkulatorB {
    berhitung(operasi, ...args) {
        if (operasi === "*") {
            return this.kaliOverload(...args);
        } else if (operasi === "/") {
            return this.bagiOverload(...args);
        } else {
            throw new Error("Simbol operasi tidak didukung.");
        }
    }

    kaliOverload(...args) {
        var kali2 = function (a, b) {
            return a * b;
        };
        var kali3 = function (a, b, c) {
            return a * b * c;
        };
        var kali4 = function (a, b, c, d) {
            return a * b * c * d;
        };

        if (args.length === 2) {
            return kali2(args[0], args[1]);
        } else if (args.length === 3) {
            return kali3(args[0], args[1], args[2]);
        } else if (args.length === 4) {
            return kali4(args[0], args[1], args[2], args[3]);
        }
    }

    bagiOverload(...args) {
        var bagi2 = function (a, b) {
            return a / b;
        };
        var bagi3 = function (a, b, c) {
            return a / b / c;
        };
        var bagi4 = function (a, b, c, d) {
            return a / b / c / d;
        };

        if (args.length === 2) {
            return bagi2(args[0], args[1]);
        } else if (args.length === 3) {
            return bagi3(args[0], args[1], args[2]);
        } else if (args.length === 4) {
            return bagi4(args[0], args[1], args[2], args[3]);
        }
    }
}

const calc = new KalkulatorB();

console.log("=== PERKALIAN ===");
console.log(calc.berhitung("*", 10, 2));
console.log(calc.berhitung("*", 10, 2, 2));
console.log(calc.berhitung("*", 10, 2, 2, 2));

console.log("=== PEMBAGIAN ===");
console.log(calc.berhitung("/", 100, 2));         
console.log(calc.berhitung("/", 100, 2, 2));     
console.log(calc.berhitung("/", 100, 2, 2, 5));