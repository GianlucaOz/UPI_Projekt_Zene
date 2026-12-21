const test = require('node:test');
const assert = require('node:assert/strict');

const {
    emailRegex,
    prikaziPoruku,
    validirajPrijavu,
    validirajRegistraciju,
    posaljiZahtjev
} = require('../js/prijavaLogika');

const URL = "http://localhost:4000";

// ---------- emailRegex ----------

test('Ispravni emailovi prolaze regex', () => {
    assert.equal(emailRegex.test("ivan@example.com"), true);
    assert.equal(emailRegex.test("ana.horvat@pmfst.hr"), true);
});

test('Neispravni emailovi ne prolaze regex', () => {
    assert.equal(emailRegex.test("ivanexample.com"), false);   // nema @
    assert.equal(emailRegex.test("ivan@example"), false);      // nema domene
    assert.equal(emailRegex.test("iv an@example.com"), false); // razmak
    assert.equal(emailRegex.test(""), false);
});

// ---------- prikaziPoruku ----------

test('prikaziPoruku: greška je crvena (zadano)', () => {
    const el = { style: {}, textContent: "" };

    prikaziPoruku(el, "Nešto nije u redu");

    assert.equal(el.textContent, "Nešto nije u redu");
    assert.equal(el.style.color, "red");
});

test('prikaziPoruku: uspjeh je zelen', () => {
    const el = { style: {}, textContent: "" };

    prikaziPoruku(el, "Uspješna prijava", true);

    assert.equal(el.textContent, "Uspješna prijava");
    assert.equal(el.style.color, "green");
});

// ---------- validirajPrijavu ----------

test('Prijava: prazna polja', () => {
    assert.equal(validirajPrijavu("", "ivan@example.com", "tajna123"),
        "Unesite korisničko ime, email i lozinku.");
    assert.equal(validirajPrijavu("ivan", "", "tajna123"),
        "Unesite korisničko ime, email i lozinku.");
    assert.equal(validirajPrijavu("ivan", "ivan@example.com", ""),
        "Unesite korisničko ime, email i lozinku.");
});

test('Prijava: neispravan email', () => {
    assert.equal(validirajPrijavu("ivan", "ivan-example.com", "tajna123"),
        "Unesite ispravan email.");
});

test('Prijava: ispravni podaci vraćaju null', () => {
    assert.equal(validirajPrijavu("ivan", "ivan@example.com", "tajna123"), null);
});

// ---------- validirajRegistraciju ----------

test('Registracija: prazna polja', () => {
    assert.equal(validirajRegistraciju("", "ivan", "tajna123"), "Popunite sva polja.");
    assert.equal(validirajRegistraciju("ivan@example.com", "", "tajna123"), "Popunite sva polja.");
    assert.equal(validirajRegistraciju("ivan@example.com", "ivan", ""), "Popunite sva polja.");
});

test('Registracija: neispravan email', () => {
    assert.equal(validirajRegistraciju("ivan@", "ivan", "tajna123"), "Unesite ispravan email.");
});

test('Registracija: prekratko korisničko ime (2 znaka)', () => {
    assert.equal(validirajRegistraciju("ivan@example.com", "iv", "tajna123"),
        "Korisničko ime mora imati barem 3 znaka.");
});

test('Registracija: korisničko ime od točno 3 znaka je dozvoljeno', () => {
    assert.equal(validirajRegistraciju("ivan@example.com", "ivo", "tajna123"), null);
});

test('Registracija: prekratka lozinka (5 znakova)', () => {
    assert.equal(validirajRegistraciju("ivan@example.com", "ivan", "12345"),
        "Lozinka mora imati barem 6 znakova.");
});

test('Registracija: lozinka od točno 6 znakova je dozvoljena', () => {
    assert.equal(validirajRegistraciju("ivan@example.com", "ivan", "123456"), null);
});

test('Registracija: ispravni podaci vraćaju null', () => {
    assert.equal(validirajRegistraciju("ivan@example.com", "ivan", "tajna123"), null);
});

// ---------- posaljiZahtjev (lažni fetch) ----------

test('posaljiZahtjev: šalje POST na ispravnu adresu s JSON tijelom', async () => {
    let primljenUrl, primljeneOpcije;

    const laznifetch = async (u, opcije) => {
        primljenUrl = u;
        primljeneOpcije = opcije;
        return { ok: true, json: async () => ({ poruka: "Prijava uspješna" }) };
    };

    const tijelo = { ime: "ivan", email: "ivan@example.com", lozinka: "tajna123" };
    await posaljiZahtjev(URL, "/korisnici/prijava", tijelo, laznifetch);

    assert.equal(primljenUrl, "http://localhost:4000/korisnici/prijava");
    assert.equal(primljeneOpcije.method, "POST");
    assert.equal(primljeneOpcije.headers["Content-Type"], "application/json");
    assert.deepEqual(JSON.parse(primljeneOpcije.body), tijelo);
});

test('posaljiZahtjev: uspješan odgovor servera', async () => {
    const laznifetch = async () => ({
        ok: true,
        json: async () => ({ poruka: "Uspješna registracija!" })
    });

    const rez = await posaljiZahtjev(URL, "/korisnici/registracija", {}, laznifetch);

    assert.equal(rez.ok, true);
    assert.equal(rez.poruka, "Uspješna registracija!");
});

test('posaljiZahtjev: server vraća grešku (npr. 401)', async () => {
    const laznifetch = async () => ({
        ok: false,
        json: async () => ({ poruka: "Pogrešan email, ime ili lozinka" })
    });

    const rez = await posaljiZahtjev(URL, "/korisnici/prijava", {}, laznifetch);

    assert.equal(rez.ok, false);
    assert.equal(rez.poruka, "Pogrešan email, ime ili lozinka");
});

test('posaljiZahtjev: server nedostupan (fetch baca grešku)', async () => {
    const laznifetch = async () => { throw new Error("Network error"); };

    const rez = await posaljiZahtjev(URL, "/korisnici/prijava", {}, laznifetch);

    assert.equal(rez.ok, false);
    assert.equal(rez.poruka, "Greška u komunikaciji sa serverom.");
});