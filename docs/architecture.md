# Arhitectură

## Componente și fluxuri
Aplicația este o pagină statică fără pas de build. `index.html` furnizează structura semantică și leagă foaia de stil și scriptul. `styles.css` definește tema întunecată, stările vizuale și layout-ul responsive. `app.js` deține modelul în memorie, evenimentele UI, randarea, contoarele și persistența.

La pornire, scriptul citește lista din `localStorage`, validează forma de bază a datelor și randărează interfața. La adăugare, schimbare de stare sau ștergere, actualizează modelul, salvează JSON-ul sub o cheie stabilă și redesenează lista și contoarele. Elementele dinamice trebuie create prin API-uri DOM și textul utilizatorului introdus ca text, nu interpretat ca HTML.

## Interfețe și ownership
| Componentă/fișier | Proprietar | Responsabilitate |
|---|---|---|
| `index.html` | Dezvoltator | Structură semantică, formular/câmp, listă și zone pentru contoare; referințe către CSS și JS |
| `styles.css` | Dezvoltator | Paletă dark, tipografie, stări interactive, focus vizibil și responsive layout |
| `app.js` | Dezvoltator | Modelul sarcinilor, evenimente, validare input, randare, contoare și acces la `localStorage` |
| `docs/requirements.md` | Arhitect software | Scop, limite, ipoteze și criterii de acceptare |
| `docs/architecture.md` | Arhitect software | Structură, decizii, interfețe și riscuri |

Interfața dintre fișiere este DOM-ul definit în HTML: scriptul selectează elemente prin identificatori stabili, iar CSS folosește clase și atribute de stare. Model minim de sarcină: identificator stabil, text și boolean `completed`.

## Decizii și riscuri
- **Decizie:** pagină statică cu JavaScript nativ; evită dependențe și permite rularea directă din fișier.
- **Decizie:** `localStorage` ca persistență simplă, fără sincronizare; datele sunt specifice profilului browserului.
- **Decizie:** modelul este sursa de adevăr în memorie; UI-ul și contoarele se reconstruiesc din acesta după fiecare acțiune.
- **Risc:** stocarea poate fi indisponibilă, dezactivată sau plină. Tratați excepțiile la citire/scriere și păstrați interfața utilizabilă; nu pretindeți persistență dacă salvarea eșuează.
- **Risc:** JSON-ul existent poate fi malformat sau poate avea formă neașteptată. Validați înainte de utilizare și folosiți listă goală când datele nu pot fi citite în siguranță.
- **Risc:** textul sarcinii este conținut neîncredere. Randarea ca text previne interpretarea lui ca markup.
- **Risc:** contrastul, focusul și controalele doar-icon pot afecta utilizabilitatea. Verificați contrastul, tastatura și etichetele accesibile în review.

## Plan și verificări
1. Implementați structura semantică și referințele dintre fișiere.
2. Adăugați stilurile dark și responsive, inclusiv focus vizibil.
3. Implementați modelul și fluxurile de adăugare, completare, ștergere, contoare și salvare/încărcare.
4. Verificați manual lista goală, intrare goală/spații, fiecare acțiune, reîncărcarea, date invalide și eșecul de stocare; parcurgeți interfața cu tastatura și pe ecran îngust.

Comenzile și rezultatele reale ale testării se consemnează în `docs/testing.md` de către rolul alocat testării; acest document descrie verificările propuse, nu afirmă că au fost executate.
