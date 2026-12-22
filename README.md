# Gitarren-Griffbrett

Aktuelle Version: **1.7** (steht in der App unter Einstellungen)

Web-App (PWA) für das Gitarren-Griffbrett, optimiert für Android-Handys.

**App öffnen:** https://michaelpl73.github.io/Gitarren-Griffbrett/

## Funktionen
- Griffbrett waagerecht (Hoch- und Querformat, zum Wischen) oder wahlweise senkrecht, 12 bis 24 Bünde, Linkshänder-Modus
- Ebenen, einzeln ein- und ausschaltbar und kombinierbar:
  - **Alle Noten** (optional nur eine bestimmte Note hervorheben)
  - **Tonleiter** in jeder Tonart (Dur, Moll, harmonisch/melodisch Moll, alle Kirchentonarten, Blues u. a.)
  - **Pentatonik** Dur und Moll (auch mit Blue Note), ganzes Griffbrett oder Box 1–5
  - **Akkord** mit seinen Tönen und Intervallen (Dur, Moll, 7, maj7, m7, sus, add9, dim, aug u. a.) und **Griffbildern** in mehreren Lagen (antippen zeigt den Griff auf dem Griffbrett)
  - **CAGED**: C-, A-, G-, E- und D-Form für Dur und Moll, einzeln oder alle zusammen
- Alle gängigen Stimmungen: Standard E, Drop D, E♭, D-Standard, Drop C/C♯/H, DADGAD, Open G/D/E/A/C, 7- und 8-Saiter, Bass, Ukulele
- Eigene Stimmungen anlegen (Einstellungen)
- Einstellungen: Sprache Deutsch (mit H) oder Englisch (mit B), Vorzeichen, Notennamen oder Intervalle, Ton beim Antippen
- Installierbar und offline nutzbar

## Auf dem Android-Handy installieren
Link in Chrome öffnen, dann Menü ⋮ > „App installieren“ bzw. „Zum Startbildschirm hinzufügen“.

## GitHub Pages
Settings > Pages > Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.

## Versionen
- **1.7**: Noten richtig benannt (C7 mit B statt A♯, Lydisch mit ♯4, E♭-Stimmung mit ♭), Saitennamen bleiben beim Wischen sichtbar, Linkshänder-Ansicht beginnt am Sattel, Platz für die Kamera-Aussparung im Querformat
- 1.6: Feinschliff: Perlmutt steht nur noch für Grundtöne, Überschriften nennen das Gezeigte, CAGED-Klammern statt bunter Flächen, weniger Kästen, größere Tasten
- 1.5: Bedienung: Grundton, Box und CAGED-Form mit einem Tipp, Umschalter Noten/Intervalle oben, bekannte Griffe (z. B. offenes Am) zuerst, Löschen lässt sich rückgängig machen, Hinweise auch in den Einstellungen sichtbar
- 1.4: Neues Design: Griffbrett steht oben und bleibt beim Scrollen sichtbar, Grundtöne in Perlmutt, Töne und Intervalle als Tabelle
- 1.3: Griffbrett immer waagerecht, auch im Hochformat (seitlich wischen; senkrecht weiterhin wählbar), im Querformat steht das Griffbrett ganz oben
- 1.2: Updates setzen sich automatisch durch (auch in der installierten App), Knopf „Nach Updates suchen“
- 1.1: Griffbilder für Akkorde, CAGED-System, Versionsanzeige in den Einstellungen
- 1.0: Griffbrett mit Noten, Tonleitern, Pentatoniken, Akkorden, Stimmungen, Einstellungen DE/EN

Bei jeder neuen Version wird die Nummer an vier Stellen erhöht: `APP_VERSION` in `app.js`, `version.json`, `VERSION` in `service-worker.js` und `?v=` in `index.html`.
