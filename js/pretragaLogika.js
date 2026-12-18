function filtrirajKvizove(
    kvizovi,
    unos = "",
    odabraniFakultet = "",
    odabraniPredmet = "",
    odabranaLekcija = ""
) {

    unos = unos.toLowerCase().trim();

    return kvizovi.filter(kviz => {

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
}

// Omogucuje koristenje funkcije u unit testovima
if (typeof module !== "undefined") {
    module.exports = { filtrirajKvizove };
}