
let kvizovi = [
    {
        id: 1,
        naziv: "Kombinacije i permutacije",
        fakultet: "PMF Split",
        predmet: "Kombinatorna matematika",
        lekcija: "Kombinacije",
        brojPitanja: 10,
        brojRjesavanja: 45
    },
    {
        id: 2,
        naziv: "MongoDB upiti",
        fakultet: "PMF Split",
        predmet: "Baze podataka",
        lekcija: "MongoDB",
        brojPitanja: 15,
        brojRjesavanja: 80
    },
    {
        id: 3,
        naziv: "JavaScript funkcije",
        fakultet: "PMF Split",
        predmet: "Web programiranje",
        lekcija: "JavaScript",
        brojPitanja: 20,
        brojRjesavanja: 65
    },
    {
        id: 4,
        naziv: "SQL upiti",
        fakultet: "PMF Split",
        predmet: "Baze podataka",
        lekcija: "SQL",
        brojPitanja: 12,
        brojRjesavanja: 30
    },
    {
        id: 5,
        naziv: "Derivacije funkcija",
        fakultet: "FESB",
        predmet: "Matematika",
        lekcija: "Derivacije",
        brojPitanja: 10,
        brojRjesavanja: 15
    },
    {
        id: 6,
        naziv: "Osnove programiranja u C-u",
        fakultet: "FESB",
        predmet: "Programiranje",
        lekcija: "Petlje",
        brojPitanja: 15,
        brojRjesavanja: 50
    }
];

/*Ovo poviše su privremeni kvizevi koji su služili za testiranje pretraživanja*/
/*po potrebi zakomentirati*/

console.log(kvizovi);


function prikaziKvizove(listaKvizova) {

    const popis = document.getElementById("popis-kvizova");

    popis.innerHTML = "";

    if (listaKvizova.length === 0) {
        popis.innerHTML = "<p>Nema pronađenih kvizova.</p>";
        return;
    }

    listaKvizova.forEach(kviz => {

        popis.innerHTML += `
            <div class="kviz-kartica">
                <h3>${kviz.naziv}</h3>
                <p>${kviz.fakultet}</p>
                <p>Predmet: ${kviz.predmet}</p>
                <p>Lekcija: ${kviz.lekcija}</p>
                <p>Broj pitanja: ${kviz.brojPitanja}</p>

                <button data-id="${kviz.id}">
                    Pokreni kviz
                </button>
            </div>
        `;

    });
}

prikaziKvizove(kvizovi);


const trazilica = document.getElementById("trazilica");


function pretraziKvizove() {

    const unos = trazilica.value.toLowerCase().trim();

    const odabraniFakultet = fakultet.value;
    const odabraniPredmet = predmet.value;
    const odabranaLekcija = lekcija.value;

    const filtriraniKvizovi = kvizovi.filter(kviz => {

        const odgovaraPretrazi =
            kviz.naziv.toLowerCase().includes(unos) ||
            kviz.predmet.toLowerCase().includes(unos);

        const odgovaraFakultetu =
            odabraniFakultet === "" ||
            kviz.fakultet === odabraniFakultet;

        const odgovaraPredmetu =
            odabraniPredmet === "" ||
            kviz.predmet === odabraniPredmet;

        const odgovaraLekciji =
            odabranaLekcija === "" ||
            kviz.lekcija === odabranaLekcija;

        return odgovaraPretrazi &&
               odgovaraFakultetu &&
               odgovaraPredmetu &&
               odgovaraLekciji;

    });

    prikaziKvizove(filtriraniKvizovi);
}

trazilica.addEventListener("input", pretraziKvizove);


const fakultet = document.getElementById("fakultet");
const predmet = document.getElementById("predmet");
const lekcija = document.getElementById("lekcija");



function popuniFiltere() {

    const fakulteti = [...new Set(
        kvizovi.map(kviz => kviz.fakultet)
    )];

    fakultet.innerHTML = '<option value="">Svi fakulteti</option>';

    fakulteti.forEach(f => {
        fakultet.add(new Option(f, f));
    });

    popuniPredmete();
}


function popuniPredmete() {

    const odabraniFakultet = fakultet.value;

    const dostupniKvizovi = kvizovi.filter(kviz => {
        return odabraniFakultet === "" ||
               kviz.fakultet === odabraniFakultet;
    });

    const predmeti = [...new Set(
        dostupniKvizovi.map(kviz => kviz.predmet)
    )];

    predmet.innerHTML = '<option value="">Svi predmeti</option>';

    predmeti.forEach(p => {
        predmet.add(new Option(p, p));
    });

    popuniLekcije();
}


function popuniLekcije() {

    const odabraniFakultet = fakultet.value;
    const odabraniPredmet = predmet.value;

    const dostupniKvizovi = kvizovi.filter(kviz => {

        const odgovaraFakultetu =
            odabraniFakultet === "" ||
            kviz.fakultet === odabraniFakultet;

        const odgovaraPredmetu =
            odabraniPredmet === "" ||
            kviz.predmet === odabraniPredmet;

        return odgovaraFakultetu && odgovaraPredmetu;
    });

    const lekcije = [...new Set(
        dostupniKvizovi.map(kviz => kviz.lekcija)
    )];

    lekcija.innerHTML = '<option value="">Sve lekcije</option>';

    lekcije.forEach(l => {
        lekcija.add(new Option(l, l));
    });
}




popuniFiltere();


fakultet.addEventListener("change", () => {
    popuniPredmete();
    pretraziKvizove();
});

predmet.addEventListener("change", () => {
    popuniLekcije();
    pretraziKvizove();
});

lekcija.addEventListener("change", pretraziKvizove);
