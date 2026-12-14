<?php
/*
 * Formularversand für meineersteyacht.de
 * Fragebogen und Verkaufsanfrage kommen hier an und werden als E-Mail
 * (mit Fotos und Unterlagen im Anhang) an das Postfach geschickt.
 * Auf dem Server wird nichts gespeichert.
 */
declare(strict_types=1);

/* ===== Hier anpassen ===== */
const EMPFAENGER    = 'kontakt@haacker-bootsvermittlung.de';
const ABSENDER      = 'formular@meineersteyacht.de';   // Adresse einer Domain im Hetzner-Konto
const ABSENDER_NAME = 'Website meineersteyacht.de';
const MAX_DATEIEN   = 20;                // Fotos und Unterlagen zusammen
const MAX_DATEI     = 6 * 1048576;       // je Datei
const MAX_GESAMT    = 9 * 1048576;       // alle Dateien zusammen (die Seite begrenzt schon auf 7,5 MB)
/* ========================= */

const FORMULARE = ['fragebogen' => 'Fragebogen', 'verkauf' => 'Verkaufsanfrage'];
const ENDUNGEN  = ['jpg', 'jpeg', 'png', 'webp', 'heic', 'heif', 'pdf', 'doc', 'docx', 'xls', 'xlsx'];

date_default_timezone_set('Europe/Berlin');
$istSkript = ($_SERVER['HTTP_X_REQUESTED_WITH'] ?? '') === 'XMLHttpRequest';

function antwort(int $status, bool $ok, bool $istSkript): void
{
    http_response_code($status);
    header('Cache-Control: no-store');
    if ($istSkript) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok]);
    } else {
        header('Content-Type: text/html; charset=utf-8');
        $text = $ok
            ? 'Vielen Dank, Ihre Anfrage ist angekommen. Ich melde mich bald bei Ihnen.'
            : 'Ihre Anfrage konnte leider nicht gesendet werden. Bitte schreiben Sie mir an ' . EMPFAENGER . '.';
        echo '<!DOCTYPE html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
           . '<title>Anfrage | Juls Haacker Bootsvermittlung</title>'
           . '<body style="font-family:sans-serif;max-width:36rem;margin:4rem auto;padding:0 1.5rem;line-height:1.6">'
           . '<p>' . htmlspecialchars($text) . '</p><p><a href="/">Zur Startseite</a></p></body></html>';
    }
    exit;
}

// Zeilenumbrüche aus Kopfzeilen entfernen, damit niemand fremde Kopfzeilen einschleusen kann
function einzeilig(string $s, int $max = 200): string
{
    $s = trim(preg_replace('/[\r\n\t]+/', ' ', $s) ?? '');
    return mb_substr($s, 0, $max);
}

function kopf(string $s): string
{
    return '=?UTF-8?B?' . base64_encode($s) . '?=';
}

function feld(string $name, int $max = 2000): string
{
    $wert = $_POST[$name] ?? '';
    return is_string($wert) ? mb_substr(trim($wert), 0, $max) : '';
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    antwort(405, false, $istSkript);
}

// Leere Anfrage: meist zu große Dateien, die PHP verworfen hat
if (empty($_POST) && empty($_FILES)) {
    antwort(413, false, $istSkript);
}

// Honigtopf: Dieses Feld ist für Menschen unsichtbar. Ist es gefüllt, war es ein Bot.
if (feld('_gotcha') !== '') {
    antwort(200, true, $istSkript);
}

$formular = feld('form-name', 40);
if (!isset(FORMULARE[$formular])) {
    antwort(400, false, $istSkript);
}

$name  = einzeilig(feld('name', 120), 120);
$email = einzeilig(feld('email', 200), 200);
if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || feld('zustimmung', 10) !== 'Ja') {
    antwort(422, false, $istSkript);
}

// Zusammenfassung baut die Seite schon lesbar auf; fehlt sie, alle Felder auflisten
$text = feld('zusammenfassung', 20000);
if ($text === '') {
    $zeilen = [];
    foreach ($_POST as $schluessel => $wert) {
        if (!is_string($wert) || in_array($schluessel, ['_gotcha', 'form-name', 'subject', 'zusammenfassung'], true)) {
            continue;
        }
        $zeilen[] = einzeilig((string) $schluessel, 60) . ': ' . mb_substr(trim($wert), 0, 2000);
    }
    $text = implode("\n", $zeilen);
}

$betreff = einzeilig(feld('subject', 160), 160);
if ($betreff === '') {
    $betreff = FORMULARE[$formular] . ': ' . $name;
}

// Fotos und Unterlagen prüfen
$anhaenge = [];
$gesamt   = 0;
$pruefer  = new finfo(FILEINFO_MIME_TYPE);
foreach ($_FILES as $schluessel => $datei) {
    if (!preg_match('/^(foto|unterlage)-\d{1,2}$/', (string) $schluessel) || !is_array($datei) || is_array($datei['error'] ?? null)) {
        continue;
    }
    if ($datei['error'] === UPLOAD_ERR_NO_FILE) {
        continue;
    }
    if ($datei['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($datei['tmp_name'])) {
        antwort(413, false, $istSkript);
    }
    $groesse = (int) $datei['size'];
    $gesamt += $groesse;
    if ($groesse > MAX_DATEI || $gesamt > MAX_GESAMT || count($anhaenge) >= MAX_DATEIEN) {
        antwort(413, false, $istSkript);
    }
    $dateiname = basename((string) $datei['name']);
    $endung    = strtolower(pathinfo($dateiname, PATHINFO_EXTENSION));
    if (!in_array($endung, ENDUNGEN, true)) {
        antwort(415, false, $istSkript);
    }
    $typ = $pruefer->file($datei['tmp_name']) ?: 'application/octet-stream';
    $istBildEndung = in_array($endung, ['jpg', 'jpeg', 'png', 'webp', 'heic', 'heif'], true);
    if ($istBildEndung && !str_starts_with($typ, 'image/')) {
        antwort(415, false, $istSkript);
    }
    if ($endung === 'pdf' && $typ !== 'application/pdf') {
        antwort(415, false, $istSkript);
    }
    $sauber = preg_replace('/[^A-Za-z0-9ÄÖÜäöüß._-]+/u', '_', pathinfo($dateiname, PATHINFO_FILENAME)) ?: 'datei';
    $anhaenge[] = [
        'name' => mb_substr($sauber, 0, 80) . '.' . $endung,
        'typ'  => $istBildEndung || $endung === 'pdf' ? $typ : 'application/octet-stream',
        'daten' => (string) file_get_contents($datei['tmp_name']),
    ];
}

// E-Mail zusammenbauen
$grenze = 'jh-' . bin2hex(random_bytes(12));
$nl = "\r\n";

$inhalt  = 'Neue Anfrage über meineersteyacht.de' . "\n";
$inhalt .= 'Formular: ' . FORMULARE[$formular] . "\n";
$inhalt .= 'Eingegangen: ' . date('d.m.Y H:i') . ' Uhr' . "\n\n";
$inhalt .= $text . "\n";
if ($anhaenge) {
    $inhalt .= "\n" . count($anhaenge) . ' Datei(en) im Anhang.' . "\n";
}
$inhalt .= "\n" . 'Antworten Sie einfach auf diese E-Mail, dann geht Ihre Antwort direkt an ' . $email . '.' . "\n";

$kopfzeilen = [
    'From: ' . kopf(ABSENDER_NAME) . ' <' . ABSENDER . '>',
    'Reply-To: ' . kopf($name) . ' <' . $email . '>',
    'MIME-Version: 1.0',
    'X-Mailer: meineersteyacht.de',
];

if ($anhaenge) {
    $kopfzeilen[] = 'Content-Type: multipart/mixed; boundary="' . $grenze . '"';
    $nachricht  = '--' . $grenze . $nl;
    $nachricht .= 'Content-Type: text/plain; charset=UTF-8' . $nl;
    $nachricht .= 'Content-Transfer-Encoding: base64' . $nl . $nl;
    $nachricht .= chunk_split(base64_encode($inhalt), 76, $nl);
    foreach ($anhaenge as $a) {
        $nachricht .= '--' . $grenze . $nl;
        $nachricht .= 'Content-Type: ' . $a['typ'] . '; name="' . kopf($a['name']) . '"' . $nl;
        $nachricht .= 'Content-Transfer-Encoding: base64' . $nl;
        $nachricht .= 'Content-Disposition: attachment; filename="' . kopf($a['name']) . '"' . $nl . $nl;
        $nachricht .= chunk_split(base64_encode($a['daten']), 76, $nl);
    }
    $nachricht .= '--' . $grenze . '--' . $nl;
} else {
    $kopfzeilen[] = 'Content-Type: text/plain; charset=UTF-8';
    $kopfzeilen[] = 'Content-Transfer-Encoding: base64';
    $nachricht = chunk_split(base64_encode($inhalt), 76, $nl);
}

$gesendet = mail(EMPFAENGER, kopf($betreff), $nachricht, implode($nl, $kopfzeilen), '-f' . ABSENDER);

antwort($gesendet ? 200 : 500, $gesendet, $istSkript);
