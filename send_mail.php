<?php
use PHPMailer\PHPMailer\PHPMailer;

require __DIR__ . '/vendor/autoload.php';

// Palitan mo ang mga ito. Gumamit ng Gmail App Password.
const SENDER_EMAIL = 'user@example.com';
const APP_PASSWORD = 'secret';
const SENDER_NAME  = 'Ang Pangalan Mo';
const LOVE_EMAIL   = 'joe@example.net';

function reply(int $code, string $message): void
{
    http_response_code($code);
    exit($message);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(405, 'Method not allowed');

session_start();
if (time() - ($_SESSION['sent_at'] ?? 0) < 60) reply(429, 'Please wait a minute');

try {
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = SENDER_EMAIL;
    $mail->Password   = APP_PASSWORD;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mail->Port       = 465;
    $mail->CharSet    = 'UTF-8';
    $mail->setFrom(SENDER_EMAIL, SENDER_NAME);
    $mail->addAddress(LOVE_EMAIL);
    $mail->Subject = 'I love you';
    $mail->Body    = 'Happy Valentine’s Day, my love. You are the best thing that has ever happened to me ♥';
    $mail->send();
    $_SESSION['sent_at'] = time();
    reply(200, 'Sent');
} catch (Throwable $e) {
    error_log($e->getMessage());
    reply(500, 'Not sent');
}
