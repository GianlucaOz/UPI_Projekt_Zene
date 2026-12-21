const url = "http://localhost:4000";

// ---------- PRIJAVA ----------
const btnPrijava = document.getElementById("btnPrijava");

if (btnPrijava) {
    const porukaL = document.getElementById("porukaL");

    btnPrijava.addEventListener("click", async () => {
        const ime = document.getElementById("login-ime").value.trim();
        const email = document.getElementById("login-email").value.trim().toLowerCase();
        const lozinka = document.getElementById("login-lozinka").value;

        const greska = validirajPrijavu(ime, email, lozinka);
        if (greska) return prikaziPoruku(porukaL, greska);

        const rez = await posaljiZahtjev(url, "/korisnici/prijava", { ime, email, lozinka });
        prikaziPoruku(porukaL, rez.poruka, rez.ok);
        if (rez.ok) window.location.href = "glavna.html";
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

        const greska = validirajRegistraciju(email, ime, lozinka);
        if (greska) return prikaziPoruku(porukaR, greska);

        const rez = await posaljiZahtjev(url, "/korisnici/registracija", { email, ime, lozinka });
        prikaziPoruku(porukaR, rez.poruka, rez.ok);

        if (rez.ok) {
            setTimeout(() => {
                window.location.href = "prijava.html";
            }, 1500);
        }
    });
}