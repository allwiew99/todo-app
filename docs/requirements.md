# Cerințe

## Obiectiv
Aplicație Todo locală, simplă, pentru gestionarea sarcinilor într-un browser modern, cu interfață dark mode contemporană, inspirată de simplitatea vizuală Apple.

## Criterii de acceptare
- [ ] Utilizatorul poate adăuga o sarcină cu text nevid; spațiile de la început și sfârșit sunt eliminate.
- [ ] O sarcină poate fi marcată finalizată și readusă la starea rămasă.
- [ ] Utilizatorul poate șterge o sarcină.
- [ ] Interfața afișează corect numărul sarcinilor finalizate și rămase, inclusiv când lista este goală.
- [ ] Modificările se salvează automat în `localStorage` și se restaurează după reîncărcarea paginii în același browser/profil.
- [ ] Aspectul este dark mode, lizibil, adaptabil la ecrane înguste și utilizabil cu tastatura; controalele au nume accesibile.
- [ ] Aplicația funcționează fără dependențe, compilare sau instalări, prin deschiderea `index.html` într-un browser modern.

## Domeniu
**Inclus:** o singură listă locală; creare, bifare/debifare și ștergere; contoare; persistență locală; interfață responsive dark.

**Exclus:** conturi, sincronizare între dispozitive, backend, categorii, termene, căutare/filtrare, editare a textului după creare, export/import și comutator de temă.

## Constrângeri și ipoteze
- Implementare exclusiv în HTML, CSS și JavaScript nativ; fără biblioteci sau servicii externe.
- Persistența este limitată la browserul și profilul curent; ștergerea datelor site-ului poate elimina lista.
- La prima versiune, ordinea este ordinea adăugării; sarcinile finalizate rămân în listă până la ștergere.
- Cheia și schema din `localStorage` sunt interne aplicației; o valoare lipsă sau invalidă pornește cu listă goală.
- Se țintește un browser modern cu suport pentru `localStorage`, DOM și CSS standard.
