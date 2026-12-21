const express = require("express");
const app = express();

app.use(function (req, res, next) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, OPTIONS, PUT, PATCH, DELETE"
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-Requested-With,content-type"
  );
  res.setHeader("Access-Control-Allow-Credentials", true);

  // odgovor na preflight zahtjev
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

const body_parser = require("body-parser");
app.use(body_parser.json());

// učitavanje podataka iz datoteke
let podaci = require("./korisnici.js");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// RUTE

// osnovna ruta - localhost:4000/
app.get("/", (req, res) => res.send("Dobrodošli na server prijave!"));

//-----------GET--------------------

// svi korisnici
app.get("/korisnici", (req, res) => res.json(podaci));

// jedan korisnik
app.get("/korisnici/:id", (req, res) => {
  const korisnikId = Number(req.params.id);
  if (isNaN(korisnikId) || korisnikId < 0) {
    return res.status(400).json({ poruka: "Zahtjev nije ispravan!" });
  }
  const rez = podaci.filter((el) => korisnikId == el.id);
  if (rez.length > 0) {
    res.status(200).json(rez[0]);
  } else {
    res.status(204).send();
  }
});

//-------------POST------------------

// REGISTRACIJA
app.post("/korisnici/registracija", (req, res) => {
  const { email, ime, lozinka } = req.body;

  if (!email || !ime || !lozinka) {
    return res.status(400).json({ poruka: "Popunite sva polja." });
  }
  if (!emailRegex.test(email)) {
    return res.status(400).json({ poruka: "Unesite ispravan email." });
  }
  if (ime.length < 3) {
    return res.status(400).json({ poruka: "Korisničko ime mora imati barem 3 znaka." });
  }
  if (lozinka.length < 6) {
    return res.status(400).json({ poruka: "Lozinka mora imati barem 6 znakova." });
  }

  const imePostoji = podaci.some((k) => k.ime.toLowerCase() === ime.toLowerCase());
  if (imePostoji) {
    return res.status(400).json({ poruka: "Korisničko ime je već zauzeto." });
  }

  const emailPostoji = podaci.some((k) => k.email.toLowerCase() === email.toLowerCase());
  if (emailPostoji) {
    return res.status(400).json({ poruka: "Korisnik s tim emailom već postoji." });
  }

  const novi = {
    id: podaci.length + 1,
    email: email.toLowerCase(),
    ime,
    lozinka,
  };
  podaci.push(novi);

  res.status(200).json({ poruka: "Uspješna registracija!" });
});

// PRIJAVA
app.post("/korisnici/prijava", (req, res) => {
  const { email, ime, lozinka } = req.body;

  if (!email || !ime || !lozinka) {
    return res.status(400).json({ poruka: "Unesite email, korisničko ime i lozinku." });
  }

  const pronadeniKorisnik = podaci.find(
    (k) =>
      k.ime === ime &&
      k.email.toLowerCase() === email.toLowerCase() &&
      k.lozinka === lozinka
  );

  if (pronadeniKorisnik) {
    res.status(200).json({ poruka: "Prijava uspješna" });
  } else {
    res.status(401).json({ poruka: "Pogrešan email, ime ili lozinka" });
  }
});

//--------------PUT------------------
app.put("/korisnici/:id", (req, res) => {
  const korisnikId = req.params.id;
  const novi = req.body;

  let nasao = false;
  const noviNizPodataka = [];
  podaci.forEach((stari) => {
    if (stari.id == korisnikId) {
      noviNizPodataka.push({ ...novi, id: stari.id });
      nasao = true;
    } else {
      noviNizPodataka.push(stari);
    }
  });

  if (nasao) {
    podaci = noviNizPodataka;
    res.status(200).json({ poruka: "Uspješno ažurirani podaci!", podaci: podaci });
  } else {
    res.status(204).send();
  }
});

//-------------DELETE-----------------
app.delete("/korisnici/:id", (req, res) => {
  const korisnikId = Number(req.params.id);
  const podaciNakonBrisanja = podaci.filter((k) => k.id != korisnikId);

  if (podaciNakonBrisanja.length === podaci.length) {
    res.status(404).send("Podatak za brisanje nije pronađen");
  } else {
    podaci = podaciNakonBrisanja;
    res.send(podaci);
  }
});

app.listen(4000, () => console.log("Server sluša port 4000!"));