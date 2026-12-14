# Juls Haacker Bootsvermittlung – Website

*Vom Traum aufs Meer*

Die Website besteht aus einfachen HTML-Seiten ohne Baukasten und ohne Build-Schritt. Sie liegt bei **Hetzner Webhosting** (Rechenzentrum in Deutschland). Sobald sich auf dem Zweig `main` etwas ändert, lädt GitHub den Ordner `website/` automatisch per verschlüsseltem FTP nach `public_html/` hoch (`.github/workflows/veroeffentlichen.yml`).

## Arbeitsweise

- Neue Änderungen kommen zuerst auf den Zweig `entwurf`.
- Veröffentlicht wird, indem `entwurf` in `main` übernommen wird.
- Die Zugangsdaten für Hetzner liegen als Geheimnisse im Repository (Settings → Secrets and variables → Actions): `FTP_SERVER`, `FTP_BENUTZER`, `FTP_PASSWORT`. Fehlen sie, lädt GitHub nichts hoch.

## Was liegt wo?

| Was | Datei |
| --- | --- |
| E-Mail, Telefon, Formular-Einstellungen | `website/assets/site.js` (ganz oben, Abschnitt „Hier anpassen“) |
| Versand der Formulare per E-Mail | `website/senden.php` (ganz oben, Abschnitt „Hier anpassen“) |
| Weiterleitungen, Sicherheit, Upload-Grenzen | `website/.htaccess`, `website/.user.ini` |
| Gutachter für die Europakarte | `website/assets/gutachter.js` |
| Partner: Versicherungen, Hersteller, Boote mit Siegel | `website/assets/partner.js` |
| Preise | `website/preise.html` |
| Farben und Gestaltung | `website/assets/style.css` |
| Impressum und Datenschutz | `website/impressum.html`, `website/datenschutz.html` |

## Formulare

Fragebogen (`fragebogen`) und Verkaufsanfrage (`verkauf`) gehen an `senden.php`. Das Skript prüft die Angaben und schickt sie als E-Mail an kontakt@haacker-bootsvermittlung.de, Fotos und Unterlagen im Anhang. Auf dem Server wird nichts gespeichert. Absender ist formular@meineersteyacht.de, „Antworten“ geht direkt an die Person, die das Formular ausgefüllt hat.

Fotos werden im Browser verkleinert. Pro Anfrage: höchstens 15 Fotos und 5 Unterlagen, zusammen höchstens 7,5 MB. Ein unsichtbares Feld (`_gotcha`) hält einfache Spam-Bots ab.

## Domain und E-Mail

Hauptadresse ist **meineersteyacht.de**; **haacker-bootsvermittlung.de** leitet dorthin weiter. Beide Domains und das Postfach kontakt@haacker-bootsvermittlung.de liegen bei IONOS. Bei IONOS zeigt meineersteyacht.de per DNS auf den Hetzner-Server.

## Früher: Netlify

Bis Dezember 2026 lag die Website bei Netlify. `netlify.toml` bleibt nur so lange, bis das Netlify-Projekt gelöscht ist, und kann danach weg.

## Noch offen

- Impressum um die Umsatzsteuer-ID ergänzen, sobald vorhanden
- Impressum, Datenschutz und Maklervertrag rechtlich prüfen lassen
