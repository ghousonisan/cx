<?php
/**
 * Form mail handler (shared-hosting PHP). No third-party service: the web
 * host's own mail system sends the message.
 *
 *   POST /send-mail.php?kind=contact  -> info@ciphermutex.com
 *   POST /send-mail.php?kind=careers  -> hr@ciphermutex.com  (CV attached)
 *
 * Upload this file to the site's public_html next to index.html.
 */

// ---- Settings -------------------------------------------------------------
$MAIL_INFO = 'info@ciphermutex.com';
$MAIL_HR   = 'hr@ciphermutex.com';
// Must be an address on YOUR domain, or hosts/spam filters may reject the mail.
$MAIL_FROM = 'info@ciphermutex.com';

// TESTING ONLY: while this is not empty, EVERY form goes to this address.
// Set it to '' (empty) before going live.
$TEST_RECIPIENT = 'sahana19362004@gmail.com';
// ---------------------------------------------------------------------------

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond($ok, $status = 200, $message = '') {
    http_response_code($status);
    echo json_encode(['ok' => $ok, 'message' => $message]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(false, 405);
}

$kind = $_GET['kind'] ?? 'contact';
if ($kind !== 'contact' && $kind !== 'careers') {
    respond(false, 404);
}

// Small rate limit: 5 submissions / 10 minutes per IP.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/cx_form_' . md5($ip);
$now = time();
$times = is_file($rateFile) ? array_filter(array_map('intval', explode(',', (string) file_get_contents($rateFile))), fn($t) => $now - $t < 600) : [];
if (count($times) >= 5) {
    respond(false, 429, 'Too many requests.');
}
$times[] = $now;
file_put_contents($rateFile, implode(',', $times));

// Collect text fields.
$fields = [];
foreach ($_POST as $key => $value) {
    if (is_array($value)) continue;
    $value = trim((string) $value);
    if ($value === '') continue;
    $fields[preg_replace('/[^A-Za-z0-9_ -]/', '', (string) $key)] = mb_substr($value, 0, 5000);
}
if (!$fields) {
    respond(false, 400, 'Empty form.');
}

$label = fn($k) => ucfirst(trim(preg_replace('/[_-]+/', ' ', $k)));
$h = fn($s) => htmlspecialchars($s, ENT_QUOTES, 'UTF-8');

$to = $TEST_RECIPIENT !== '' ? $TEST_RECIPIENT : ($kind === 'careers' ? $MAIL_HR : $MAIL_INFO);

$subject = $kind === 'careers' ? 'New job application' : 'New enquiry';
if (!empty($fields['role'])) $subject .= ' - ' . $fields['role'];
if (!empty($fields['form'])) $subject .= ' (' . $fields['form'] . ')';
$subject .= ' - CipherMuteX website';
// Strip line breaks so nothing can be injected into headers.
$subject = '=?UTF-8?B?' . base64_encode(preg_replace('/[\r\n]+/', ' ', $subject)) . '?=';

$rows = '';
$text = '';
foreach ($fields as $k => $v) {
    $rows .= '<tr><td style="padding:6px 12px;font-weight:600;vertical-align:top">' . $h($label($k)) . '</td><td style="padding:6px 12px">' . nl2br($h($v)) . '</td></tr>';
    $text .= $label($k) . ': ' . $v . "\n";
}
$html = '<table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">' . $rows . '</table>';

// Optional CV (careers).
$attachment = null;
if (!empty($_FILES['resume']) && $_FILES['resume']['error'] === UPLOAD_ERR_OK) {
    $file = $_FILES['resume'];
    $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    if ($file['size'] > 5 * 1024 * 1024) respond(false, 400, 'File too large (max 5 MB).');
    if (!in_array($ext, ['pdf', 'doc', 'docx'], true)) respond(false, 400, 'Upload a PDF or Word file.');
    $attachment = [
        'name' => preg_replace('/[^A-Za-z0-9._-]/', '_', basename($file['name'])),
        'data' => chunk_split(base64_encode(file_get_contents($file['tmp_name']))),
    ];
}

// Build the message.
$boundary = 'cx_' . bin2hex(random_bytes(12));
$altBoundary = 'cx_alt_' . bin2hex(random_bytes(12));

$headers = [
    'From: CipherMuteX Website <' . $MAIL_FROM . '>',
    'MIME-Version: 1.0',
    'Content-Type: multipart/mixed; boundary="' . $boundary . '"',
];
$replyTo = $fields['email'] ?? '';
if ($replyTo !== '' && filter_var($replyTo, FILTER_VALIDATE_EMAIL) && !preg_match('/[\r\n]/', $replyTo)) {
    $headers[] = 'Reply-To: ' . $replyTo;
}

$body  = "--$boundary\r\n";
$body .= "Content-Type: multipart/alternative; boundary=\"$altBoundary\"\r\n\r\n";
$body .= "--$altBoundary\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($text)) . "\r\n";
$body .= "--$altBoundary\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($html)) . "\r\n";
$body .= "--$altBoundary--\r\n";
if ($attachment) {
    $body .= "--$boundary\r\n";
    $body .= 'Content-Type: application/octet-stream; name="' . $attachment['name'] . "\"\r\n";
    $body .= "Content-Transfer-Encoding: base64\r\n";
    $body .= 'Content-Disposition: attachment; filename="' . $attachment['name'] . "\"\r\n\r\n";
    $body .= $attachment['data'] . "\r\n";
}
$body .= "--$boundary--";

// "-f" sets the envelope sender so the host accepts and signs the mail.
$sent = mail($to, $subject, $body, implode("\r\n", $headers), '-f' . $MAIL_FROM);

respond($sent, $sent ? 200 : 500, $sent ? '' : 'Mail could not be sent.');
