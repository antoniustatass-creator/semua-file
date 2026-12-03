class Koki {
    nama;
    #resepRahasia;
    posisi;



    constructor(nama, posisi, resepRahasia) {
        this.nama = nama;
        this.posisi = posisi;
        this.#resepRahasia = resepRahasia;

    }

    getInfo(){
    console.log(`${this.nama} Bertuas sebagai ${this.posisi }`)
    console.log(`Resep amannya ada di dalam class ${this.#resepRahasia}`)

    }
}
const chef = new Koki("UMI", "Head Chef", "Bumbu  Rahasia Krabby Patty");
chef.getInfo();
console.log (chef.#resepRahasia)