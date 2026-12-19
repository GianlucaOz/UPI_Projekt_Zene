const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function prikaziPoruku(el, tekst, uspjeh = false) {
    el.style.color = uspjeh ? "green" : "red";
    el.textContent = tekst;
}

const url = "http://localhost:4000"

// ---------- PRIJAVA ----------
const btnPrijava = document.getElementById("btnPrijava");

if (btnPrijava) {
    const porukaL = document.getElementById("porukaL");

    btnPrijava.addEventListener("click", async () => {
        const ime = document.getElementById("login-ime").value.trim();
        const email = document.getElementById("login-email").value.trim().toLowerCase();
        const lozinka = document.getElementById("login-lozinka").value;

        if (!ime || !email || !lozinka) {
            return prikaziPoruku(porukaL, "Unesite korisničko ime, email i lozinku.");
        }

        if (!emailRegex.test(email)) {
            return prikaziPoruku(porukaL, "Unesite ispravan email.");
        }

        try {
            const odgovor = await fetch(`${url}/korisnici/prijava`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ime, email, lozinka })
            });

            const podaci = await odgovor.json();
            prikaziPoruku(porukaL, podaci.poruka, odgovor.ok);
            // if (odgovor.ok) window.location.href = "/pocetna.html";
        } catch (err) {
            prikaziPoruku(porukaL, "Greška u komunikaciji sa serverom.");
        }
    });
}

// ---------- REGISTRACIJA ----------
const btnReg = document.getElementById("btnReg");

if (btnReg) {
    const porukaR = document.getElementById("porukaR");

    btnReg.addEventListener("click", async () => {
        const email = document.getElementById("reg-email").value.trim().toLowerCase();
        const ime = document.getElementById("reg-ime").value.trim();
        const lozinka = document.getElementById("reg-lozinka").value;

        if (!email || !ime || !lozinka) {
            return prikaziPoruku(porukaR, "Popunite sva polja.");
        }

        if (!emailRegex.test(email)) {
            return prikaziPoruku(porukaR, "Unesite ispravan email.");
        }

        if (ime.length < 3) {
            return prikaziPoruku(porukaR, "Korisničko ime mora imati barem 3 znaka.");
        }

        if (lozinka.length < 6) {
            return prikaziPoruku(porukaR, "Lozinka mora imati barem 6 znakova.");
        }

        try {
            const odgovor = await fetch(`${url}/korisnici/registracija`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, ime, lozinka })
            });

            const podaci = await odgovor.json();
            prikaziPoruku(porukaR, podaci.poruka, odgovor.ok);

            if (odgovor.ok) {
                setTimeout(() => {
                    window.location.href = "prijava.html";
                }, 1500);
            }
        } catch (err) {
            prikaziPoruku(porukaR, "Greška u komunikaciji sa serverom.");
        }
    });
}