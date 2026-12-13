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

Hauptadresse ist **meineersteyacht.de**; **haacker-bootsvermittlung.de** leitet als zweite Domain dorthin weiter. Beide Domains liegen bei IONOS, die Website bei Netlify (Projekt „haacker-bootsvermittlung“). Kontaktadresse: kontakt@haacker-bootsvermittlung.de.

## Vor dem Start noch offen

- Datenschutz: Videodienst für begleitete Besichtigungen eintragen; Impressum um die Umsatzsteuer-ID ergänzen, sobald vorhanden; beides rechtlich prüfen lassen
- Beide Domains bei Netlify eintragen (meineersteyacht.de als Hauptdomain, haacker-bootsvermittlung.de als Alias) und die DNS-Einträge bei IONOS setzen
