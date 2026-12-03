class MenuMakanan {
    constructor(namaMenu, kategori, modalBahan) {
        this.namaMenu = namaMenu;
        this.kategori = kategori;
        this._modalBahan = modalBahan;
    }

    tampilkanData3159() {
        console.log(`Menu ${this.namaMenu} masuk kategori ${this.kategori}`);
    }
}

const menu1 = new MenuMakanan(
    "Nasi Goreng",
    "Makanan Utama",
    15000
);

function createMenuMakanan3159(namaMenu, kategori, modalBahan) {
    const menuProto = {
        tampilkanData() {
            console.log(`Menu ${this.namaMenu} masuk kategori ${this.kategori}`);
        }
    };

    const menu = Object.create(menuProto);

    menu.namaMenu = namaMenu;
    menu.kategori = kategori;
    menu._modalBahan = modalBahan;

    return menu;
}

const menu2 = createMenuMakanan3159(
    "Es Teh",
    "Minuman",
    5000
);

const menuPrototype = {
    tampilkanData3159() {
        console.log(`Menu ${this.namaMenu} masuk kategori ${this.kategori}`);
    }
};

const menu3 = Object.create(menuPrototype);

menu3.namaMenu = "Puding";
menu3.kategori = "Dessert";
menu3._modalBahan = 8000;

menu1.tampilkanData3159();
menu2.tampilkanData3159();
menu3.tampilkanData3159();