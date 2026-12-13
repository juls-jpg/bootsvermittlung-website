# Juls Haacker Bootsvermittlung – Website

*Vom Traum aufs Meer*

Die Website besteht aus einfachen HTML-Seiten ohne Baukasten und ohne Build-Schritt. Netlify veröffentlicht automatisch den Ordner `website/`, sobald hier etwas geändert wird.

## Was liegt wo?

| Was | Datei |
| --- | --- |
| E-Mail, Telefon, Formular-Einstellungen | `website/assets/site.js` (ganz oben, Abschnitt „Hier anpassen“) |
| Gutachter für die Europakarte | `website/assets/gutachter.js` |
| Partner: Versicherungen, Hersteller, Boote mit Siegel | `website/assets/partner.js` |
| Farben und Gestaltung | `website/assets/style.css` |
| Impressum und Datenschutz | `website/impressum.html`, `website/datenschutz.html` |

## Formulare

Fragebogen (`fragebogen`) und Verkaufsanfrage (`verkauf`) laufen über Netlify Forms. Neue Anfragen stehen im Netlify-Projekt unter **Forms**. Fotos werden im Browser verkleinert und einzeln als `foto-1`, `foto-2` … übertragen, Unterlagen als `unterlage-1` …; eine Anfrage darf zusammen höchstens 7,5 MB groß sein.

Bearbeitete Anfragen bitte in Netlify löschen – so steht es auch in der Datenschutzerklärung.

## Domain

Hauptadresse ist **haacker-bootsvermittlung.de**; **meineersteyacht.de** leitet als zweite Domain dorthin weiter. Beide Domains liegen bei IONOS, die Website bei Netlify. Kontaktadresse: kontakt@haacker-bootsvermittlung.de.

## Vor dem Start noch offen

- Telefonnummer in `website/assets/site.js` eintragen
- Impressum und Datenschutz vervollständigen (gelb markierte Platzhalter) und rechtlich prüfen lassen
- Beide Domains bei Netlify eintragen (haacker-bootsvermittlung.de als Hauptdomain, meineersteyacht.de als Alias) und die DNS-Einträge bei IONOS setzen
