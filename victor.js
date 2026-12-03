
class Vektor3159 {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    add3159(vektor) {
        return new Vektor3159(
            this.x + vektor.x,
            this.y + vektor.y
        );
    }

    toString3159() {
        return `(${this.x}, ${this.y})`;
    }
}

const a3159 = new Vektor3159(3, 5);
const b3159 = new Vektor3159(5, 7);

const hasil3159 = a3159.add3159(b3159);

console.log(hasil3159.toString3159());
