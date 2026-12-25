<?php
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['success' => false, 'message' => 'Táto požiadavka nie je povolená.'], JSON_UNESCAPED_UNICODE);
  exit;
}

$name = trim(strip_tags($_POST['name'] ?? ''));
$email = trim($_POST['email'] ?? '');
$phone = trim(strip_tags($_POST['phone'] ?? ''));
$subject = trim(strip_tags($_POST['subject'] ?? ''));
$message = trim(strip_tags($_POST['message'] ?? ''));
$honeypot = trim($_POST['website'] ?? '');

if ($honeypot !== '') {
  echo json_encode(['success' => true, 'message' => 'Ďakujeme, správu sme prijali.'], JSON_UNESCAPED_UNICODE);
  exit;
}

if ($name === '' || $email === '' || $subject === '' || $message === '') {
  http_response_code(422);
  echo json_encode(['success' => false, 'message' => 'Vyplňte prosím meno, e-mail, predmet aj správu.'], JSON_UNESCAPED_UNICODE);
  exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  http_response_code(422);
  echo json_encode(['success' => false, 'message' => 'Zadajte platnú e-mailovú adresu.'], JSON_UNESCAPED_UNICODE);
  exit;
}

if (mb_strlen($name) > 100 || mb_strlen($subject) > 150 || mb_strlen($message) > 5000) {
  http_response_code(422);
  echo json_encode(['success' => false, 'message' => 'Jedno z textových polí je príliš dlhé.'], JSON_UNESCAPED_UNICODE);
  exit;
}

$recipient = 'stolar@pobox.sk';
$mailSubject = 'Správa z webu: ' . $subject;
$body = "Meno: {$name}\nE-mail: {$email}\nTelefón: {$phone}\n\n{$message}";
$headers = "From: Web STOLÁRSTVO STÚPAL <noreply@" . ($_SERVER['HTTP_HOST'] ?? 'localhost') . ">\r\n";
$headers .= "Reply-To: {$email}\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

if (!@mail($recipient, '=?UTF-8?B?' . base64_encode($mailSubject) . '?=', $body, $headers)) {
  http_response_code(500);
  echo json_encode(['success' => false, 'message' => 'Správu sa momentálne nepodarilo odoslať. Zavolajte nám, prosím, alebo napíšte na stolar@pobox.sk.'], JSON_UNESCAPED_UNICODE);
  exit;
}

echo json_encode(['success' => true, 'message' => 'Ďakujeme. Správa bola odoslaná.'], JSON_UNESCAPED_UNICODE);
