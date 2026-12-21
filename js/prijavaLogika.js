const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function prikaziPoruku(el, tekst, uspjeh = false) {
    el.style.color = uspjeh ? "green" : "red";
    el.textContent = tekst;
}

// Vraća tekst greške ili null ako je sve u redu
function validirajPrijavu(ime, email, lozinka) {
    if (!ime || !email || !lozinka) {
        return "Unesite korisničko ime, email i lozinku.";
    }
    if (!emailRegex.test(email)) {
        return "Unesite ispravan email.";
    }
    return null;
}

function validirajRegistraciju(email, ime, lozinka) {
    if (!email || !ime || !lozinka) {
        return "Popunite sva polja.";
    }
    if (!emailRegex.test(email)) {
        return "Unesite ispravan email.";
    }
    if (ime.length < 3) {
        return "Korisničko ime mora imati barem 3 znaka.";
    }
    if (lozinka.length < 6) {
        return "Lozinka mora imati barem 6 znakova.";
    }
    return null;
}

// fetchFn se može zamijeniti lažnom funkcijom u testovima
async function posaljiZahtjev(url, putanja, tijelo, fetchFn = fetch) {
    try {
        const odgovor = await fetchFn(`${url}${putanja}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(tijelo)
        });
        const podaci = await odgovor.json();
        return { ok: odgovor.ok, poruka: podaci.poruka };
    } catch (err) {
        return { ok: false, poruka: "Greška u komunikaciji sa serverom." };
    }
}

// Omogućuje uvoz u Node.js (testovi), a u pregledniku se ignorira
if (typeof module !== "undefined") {
    module.exports = {
        emailRegex,
        prikaziPoruku,
        validirajPrijavu,
        validirajRegistraciju,
        posaljiZahtjev
    };
}