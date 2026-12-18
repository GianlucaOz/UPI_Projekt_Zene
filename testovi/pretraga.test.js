const test = require('node:test');
const assert = require('node:assert/strict');

const { filtrirajKvizove } = require('../js/pretragaLogika');

// Podaci za unit testiranje
const testniKvizovi = [
    {
        id: 1,
        naziv: "MongoDB upiti",
        fakultet: "PMF Split",
        predmet: "Baze podataka",
        lekcija: "MongoDB"
    },
    {
        id: 2,
        naziv: "SQL upiti",
        fakultet: "PMF Split",
        predmet: "Baze podataka",
        lekcija: "SQL"
    },
    {
        id: 3,
        naziv: "Derivacije funkcija",
        fakultet: "FESB",
        predmet: "Matematika",
        lekcija: "Derivacije"
    }
];

// Test 1
test('Pretrazivanje po nazivu kviza', () => {

    const rezultat = filtrirajKvizove(testniKvizovi, "MongoDB");

    assert.equal(rezultat.length, 1);
    assert.equal(rezultat[0].naziv, "MongoDB upiti");
});

// Test 2
test('Pretrazivanje po predmetu', () => {

    const rezultat = filtrirajKvizove(testniKvizovi, "Baze podataka");

    assert.equal(rezultat.length, 2);
    assert.equal(rezultat[0].naziv, "MongoDB upiti");
    assert.equal(rezultat[1].naziv, "SQL upiti");
});
// Test 3
test('Filtriranje po fakultetu', () => {

    const rezultat = filtrirajKvizove(
        testniKvizovi, "", "PMF Split"
    );

    assert.equal(rezultat.length, 2);
});

// Test 4
test('Filtriranje po predmetu', () => {

    const rezultat = filtrirajKvizove(
        testniKvizovi, "", "", "Baze podataka"
    );

    assert.equal(rezultat.length, 2);
});

// Test 5
test('Filtriranje po lekciji', () => {

    const rezultat = filtrirajKvizove(
        testniKvizovi, "", "", "", "SQL"
    );

    assert.equal(rezultat.length, 1);
    assert.equal(rezultat[0].naziv, "SQL upiti");
});