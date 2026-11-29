# Verificare și testare

Verificarea coordonatorului a fost făcută în browserul local pe desktop (1440 × 900) și mobil (390 × 844). Nu s-au instalat dependențe.

| Comandă/scenariu | Rezultat | Dovezi/observații |
|---|---|---|
| `node --check PROJECTS/todo-app/app.js` | TRECUT | Exit code 0; fără erori de sintaxă. |
| Browser: listă goală, adăugare a două sarcini și contoare | TRECUT | 0/0 inițial, apoi 2 rămase și 0 finalizate. |
| Browser: completare și contoare | TRECUT | După bifare: 1 rămasă, 1 finalizată; JSON-ul din `localStorage` reflectă starea. |
| Browser: reîncărcare | TRECUT | Cele două sarcini și contoarele s-au restaurat din `localStorage`. |
| Browser: ștergere și stare goală | TRECUT | Ștergerea ambelor sarcini a revenit la 0/0 și la mesajul de listă goală. |
| Browser: intrare cu numai spații | TRECUT | Sarcina nu a fost adăugată; interfața a anunțat validarea. |
| Browser mobil: temă și layout | TRECUT | Dark mode activ la 390 × 844, fără overflow orizontal. |
| Browser mobil: bifare/debifare | TRECUT | Contoarele s-au actualizat corect în ambele sensuri. |
| Curățarea datelor de test | TRECUT | Testele au eliminat intrările din `localStorage`; browserul a rămas pe ecranul inițial. |
| GitHub Actions Pages deploy | TRECUT | Rularea Actions `46300369224` a încheiat jobul `deploy` cu succes. |
| Verificare în browser pe site-ul live | TRECUT | `styles.css` și `app.js` s-au încărcat; tema dark, adăugarea, completarea, persistarea după refresh și ștergerea au funcționat. `localStorage` de test a fost curățat. |

Notă: prima execuție a verificării a fost oprită de selectorul de test ambiguu (două checkbox-uri). Testul a fost reluat cu selectori limitați la rând; rularea corectată a trecut. Aceasta a fost o problemă a selectorului din test, nu a aplicației.

Reviewer QA a raportat TRECUT la 320 × 740: spații respinse, trim, adăugare, bifare/debifare și contoare, ștergere, listă goală 0/0, persistență la refresh și fără overflow. A identificat inițial pierderea focusului după Space deoarece `render()` recrea lista. După fix, QA a retestat și a confirmat TRECUT: focusul rămâne pe checkbox; Tab ajunge la butonul de ștergere al aceleiași sarcini, iar Enter îl activează. Nu a observat defecte noi. Coordonatorul a verificat același flux în browser. localStorage dezactivat/plin nu a fost verificat.
