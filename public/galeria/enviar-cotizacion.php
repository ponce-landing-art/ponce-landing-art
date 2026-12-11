<?php
/**
 * ============================================================================
 * ENVÍO SEGURO DE COTIZACIÓN POR CORREO — PONCE.ART (HOSTINGER PHP 8)
 * ============================================================================
 * Medidas de seguridad incluidas:
 *  1. CORS estricto: solo acepta peticiones desde ponceart.com.
 *  2. Recálculo de precio 100% en servidor (inmune a manipulación en el navegador).
 *  3. Lista blanca estricta de opciones válidas (evita inyección de textos falsos).
 *  4. Rate Limiting por IP: máximo 3 envíos cada 10 minutos (anti-spam / anti-bots).
 *  5. Campo trampa Honeypot invisible para descartar bots automáticamente.
 *  6. Sanitización contra inyección de cabeceras (CRLF) y XSS en el HTML.
 */
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

// 1. CORS ESTRICTO: solo permitir ponceart.com
$origenesPermitidos = [
    'https://ponceart.com',
    'https://www.ponceart.com',
];
$origen = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origen !== '') {
    if (in_array($origen, $origenesPermitidos, true)) {
        header('Access-Control-Allow-Origin: ' . $origen);
        header('Vary: Origin');
    } else {
        http_response_code(403);
        echo json_encode(['ok' => false, 'error' => 'Origen no autorizado.']);
        exit;
    }
}
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Método no permitido.']);
    exit;
}

// 2. Limitar tamaño del cuerpo JSON (máx. 4 KB)
$raw = file_get_contents('php://input', false, null, 0, 4096);
$data = json_decode($raw ?: '', true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Solicitud inválida.']);
    exit;
}

// 3. HONEYPOT ANTI-BOTS: si el campo oculto "website" viene lleno, es un bot
if (!empty($data['website'])) {
    echo json_encode(['ok' => true, 'mensaje' => 'Cotización enviada correctamente.']);
    exit;
}

// 4. RATE LIMITING POR IP (máx. 3 envíos cada 10 min y espera mínima de 20 seg)
$ipCliente = $_SERVER['HTTP_CF_CONNECTING_IP']
    ?? $_SERVER['HTTP_X_FORWARDED_FOR']
    ?? $_SERVER['REMOTE_ADDR']
    ?? 'desconocida';
$ipCliente = trim(explode(',', $ipCliente)[0]);
$hashIp = hash('sha256', 'ponceart_rate_' . $ipCliente);
$archivoRate = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'pa_rl_' . $hashIp . '.json';

$ahora = time();
$ventanaSeg = 600; // 10 minutos
$maxEnvios = 3;
$esperaMinima = 20; // segundos entre envíos seguidos

$fp = @fopen($archivoRate, 'c+');
if ($fp) {
    flock($fp, LOCK_EX);
    $contenido = stream_get_contents($fp);
    $marcas = json_decode($contenido ?: '[]', true);
    if (!is_array($marcas)) {
        $marcas = [];
    }
    // Conservar solo los envíos dentro de los últimos 10 minutos
    $marcas = array_values(array_filter($marcas, function ($t) use ($ahora, $ventanaSeg) {
        return is_int($t) && ($ahora - $t) < $ventanaSeg;
    }));

    $ultimoEnvio = !empty($marcas) ? end($marcas) : 0;
    if (($ahora - $ultimoEnvio) < $esperaMinima) {
        flock($fp, LOCK_UN);
        fclose($fp);
        http_response_code(429);
        echo json_encode(['ok' => false, 'error' => 'Por favor espera unos segundos antes de enviar otra cotización.']);
        exit;
    }

    if (count($marcas) >= $maxEnvios) {
        flock($fp, LOCK_UN);
        fclose($fp);
        http_response_code(429);
        echo json_encode(['ok' => false, 'error' => 'Alcanzaste el límite de cotizaciones temporales. Intenta en 10 minutos o escríbenos por WhatsApp.']);
        exit;
    }
}

// 5. VALIDAR CORREO Y NOMBRE DEL CLIENTE (protección anti-CRLF y longitud máxima)
$correoRaw = trim((string)($data['correo'] ?? ''));
if (strlen($correoRaw) > 120 || preg_match('/[\r\n]/', $correoRaw)) {
    if ($fp) { flock($fp, LOCK_UN); fclose($fp); }
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Correo electrónico inválido.']);
    exit;
}

$correoCliente = filter_var($correoRaw, FILTER_VALIDATE_EMAIL);
if (!$correoCliente) {
    if ($fp) { flock($fp, LOCK_UN); fclose($fp); }
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Por favor ingresa un correo electrónico válido.']);
    exit;
}

$nombreLimpio = trim(preg_replace('/[\r\n]+/', ' ', strip_tags((string)($data['nombre'] ?? ''))));
$nombreCliente = $nombreLimpio !== '' ? mb_substr($nombreLimpio, 0, 60, 'UTF-8') : 'Cliente';

// 6. LISTA BLANCA + RECÁLCULO OFICIAL DEL PRECIO EN EL SERVIDOR (NUNCA CONFIAR EN EL NAVEGADOR)
$tablaTamanos = [
    '8x11' => [
        'nombre' => '8 × 11 pulgadas',
        'tiempo' => '1 a 2 semanas',
        'precios' => [1 => 60, 2 => 70],
    ],
    '11x14' => [
        'nombre' => '11 × 14 pulgadas',
        'tiempo' => '2 a 3 semanas',
        'precios' => [1 => 85, 2 => 105, 3 => 125],
    ],
    '12x15' => [
        'nombre' => '12 × 15 pulgadas',
        'tiempo' => '3 a 4 semanas',
        'precios' => [1 => 90, 2 => 115, 3 => 125, 4 => 130],
    ],
];

$tablaTecnicas = [
    'grafito' => ['nombre' => 'Grafito (Blanco y Negro)', 'extra' => 0],
    'color'   => ['nombre' => 'Color Profesional', 'extra' => 35],
];

$tablaEstilos = [
    'realismo'      => ['nombre' => 'Realismo Artístico', 'porcentaje' => 0],
    'hiperrealismo' => ['nombre' => 'Hiperrealismo de Colección', 'porcentaje' => 0],
];

$tamanoId  = (string)($data['tamanoId'] ?? '');
$tecnicaId = (string)($data['tecnicaId'] ?? '');
$estiloId  = (string)($data['estiloId'] ?? '');
$sujetoId  = (int)($data['sujetoId'] ?? 0);

if (
    !isset($tablaTamanos[$tamanoId]) ||
    !isset($tablaTecnicas[$tecnicaId]) ||
    !isset($tablaEstilos[$estiloId]) ||
    !isset($tablaTamanos[$tamanoId]['precios'][$sujetoId])
) {
    if ($fp) { flock($fp, LOCK_UN); fclose($fp); }
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Las opciones seleccionadas no son válidas.']);
    exit;
}

// Precio oficial calculado exclusivamente en el servidor
$tamanoInfo     = $tablaTamanos[$tamanoId];
$tecnicaInfo    = $tablaTecnicas[$tecnicaId];
$estiloInfo     = $tablaEstilos[$estiloId];
$subtotal       = $tamanoInfo['precios'][$sujetoId] + $tecnicaInfo['extra'];
$precio         = (int)round($subtotal + ($subtotal * ($estiloInfo['porcentaje'] / 100)));
$moneda         = 'USD';

$tamano         = $tamanoInfo['nombre'];
$tecnica        = $tecnicaInfo['nombre'];
$estilo         = $estiloInfo['nombre'];
$sujetos        = $sujetoId === 1 ? '1 Sujeto' : $sujetoId . ' Sujetos';
$tiempoEstimado = $tamanoInfo['tiempo'];

// Registrar intento válido en el archivo de Rate Limit
if ($fp) {
    $marcas[] = $ahora;
    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, json_encode($marcas));
    flock($fp, LOCK_UN);
    fclose($fp);
}

// 7. ENVÍO DE CORREOS CON CABECERAS SEGURAS Y DISEÑO HTML PONCE.ART
$correoArtista = 'ponce.art01@gmail.com';
$remitenteWeb  = 'contacto@ponceart.com';
$asuntoCliente = 'Tu Cotización de Obra Personalizada — Ponce.Art';
$asuntoArtista = "Nueva Cotización Web ($" . $precio . " $moneda) — $nombreCliente";

$nombreHtml  = htmlspecialchars($nombreCliente, ENT_QUOTES, 'UTF-8');
$tamanoHtml  = htmlspecialchars($tamano, ENT_QUOTES, 'UTF-8');
$tecnicaHtml = htmlspecialchars($tecnica, ENT_QUOTES, 'UTF-8');
$estiloHtml  = htmlspecialchars($estilo, ENT_QUOTES, 'UTF-8');
$sujetosHtml = htmlspecialchars($sujetos, ENT_QUOTES, 'UTF-8');
$tiempoHtml  = htmlspecialchars($tiempoEstimado, ENT_QUOTES, 'UTF-8');
$correoHtml  = htmlspecialchars($correoCliente, ENT_QUOTES, 'UTF-8');

$cuerpoHtml = <<<HTML
<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8" /></head>
<body style="margin:0;padding:24px;background-color:#0B0B0C;font-family:Arial,Helvetica,sans-serif;color:#F5F2EB;">
  <div style="max-width:560px;margin:0 auto;background-color:#141418;border:1px solid #3A3329;border-radius:16px;overflow:hidden;">
    <div style="padding:28px 24px;text-align:center;border-bottom:1px solid #262420;background-color:#0E0E11;">
      <div style="font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#D5B895;">PONCE.ART · PANAMÁ</div>
      <h1 style="margin:8px 0 0;font-size:24px;font-weight:normal;color:#F5F2EB;">Cotización de Obra Personalizada</h1>
    </div>

    <div style="padding:24px;">
      <p style="margin:0 0 16px;font-size:15px;color:#D6D0C4;">
        Hola <strong style="color:#F5F2EB;">{$nombreHtml}</strong>, gracias por tu interés en mi arte. Aquí tienes el resumen de tu cotización:
      </p>

      <div style="background-color:#1C1915;border:1px solid #D5B895;border-radius:12px;padding:18px;text-align:center;margin-bottom:20px;">
        <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#D5B895;">Valor Estimado</div>
        <div style="font-size:34px;font-weight:bold;color:#F5F2EB;margin-top:4px;">\${$precio} {$moneda}</div>
        <div style="font-size:12px;color:#B8B2A6;margin-top:6px;">Incluye Certificado de Autenticidad Oficial con código QR</div>
      </div>

      <table style="width:100%;border-collapse:collapse;font-size:14px;color:#E5E0D5;">
        <tr><td style="padding:8px 0;border-bottom:1px solid #262420;color:#A8A298;">Tamaño</td><td style="padding:8px 0;border-bottom:1px solid #262420;text-align:right;font-weight:bold;">{$tamanoHtml}</td></tr>
        <tr><td style="padding:8px 0;border-bottom:1px solid #262420;color:#A8A298;">Técnica</td><td style="padding:8px 0;border-bottom:1px solid #262420;text-align:right;font-weight:bold;">{$tecnicaHtml}</td></tr>
        <tr><td style="padding:8px 0;border-bottom:1px solid #262420;color:#A8A298;">Nivel de detalle</td><td style="padding:8px 0;border-bottom:1px solid #262420;text-align:right;font-weight:bold;">{$estiloHtml}</td></tr>
        <tr><td style="padding:8px 0;border-bottom:1px solid #262420;color:#A8A298;">Cantidad</td><td style="padding:8px 0;border-bottom:1px solid #262420;text-align:right;font-weight:bold;">{$sujetosHtml}</td></tr>
        <tr><td style="padding:8px 0;color:#A8A298;">Tiempo estimado</td><td style="padding:8px 0;text-align:right;font-weight:bold;color:#D5B895;">{$tiempoHtml}</td></tr>
      </table>

      <div style="margin-top:20px;padding:14px 16px;background-color:#1E1B16;border-left:3px solid #D5B895;border-radius:8px;font-size:13px;line-height:1.5;color:#E5D8C6;">
        <strong style="color:#F5F2EB;">Importante para confirmar tu encargo:</strong> Si estás interesado en iniciar tu obra, deberás <strong style="color:#F5F2EB;">entregar o reenviar esta cotización directamente al dibujante (Jelvis J. Ponce E.)</strong> junto con tu fotografía de referencia para dejar constancia oficial del pedido.
      </div>

      <div style="text-align:center;margin-top:22px;">
        <a href="https://wa.me/50764895501" style="display:inline-block;background-color:#D5B895;color:#141416;text-decoration:none;font-weight:bold;padding:12px 26px;border-radius:999px;font-size:14px;">
          Entregar cotización por WhatsApp (+507 6489-5501)
        </a>
      </div>

      <p style="margin:22px 0 0;font-size:12px;color:#8E887E;line-height:1.5;">
        * El valor mostrado es un estimado orientativo. Diferirá el precio por mascotas, objetos, estructuras, tipografías adicionales o retratos personalizados al revisar tu fotografía de referencia.
      </p>
    </div>

    <div style="padding:14px 24px;text-align:center;font-size:11px;color:#7F7A72;background-color:#0E0E11;border-top:1px solid #262420;">
      Correo oficial enviado de forma segura desde <a href="https://ponceart.com" style="color:#D5B895;text-decoration:none;">ponceart.com</a> · Jelvis J. Ponce E. (@_ponce.art)
    </div>
  </div>
</body>
</html>
HTML;

$headersCliente  = "MIME-Version: 1.0\r\n";
$headersCliente .= "Content-type: text/html; charset=UTF-8\r\n";
$headersCliente .= "From: Ponce.Art <{$remitenteWeb}>\r\n";
$headersCliente .= "Reply-To: {$correoArtista}\r\n";

$headersArtista  = "MIME-Version: 1.0\r\n";
$headersArtista .= "Content-type: text/html; charset=UTF-8\r\n";
$headersArtista .= "From: Cotizador Ponce.Art <{$remitenteWeb}>\r\n";
$headersArtista .= "Reply-To: {$correoCliente}\r\n";

$cuerpoArtista = str_replace(
    "gracias por tu interés en mi arte.",
    "(Correo del cliente: <strong>{$correoHtml}</strong>) solicitó esta cotización en ponceart.com.",
    $cuerpoHtml
);

$paramExtra = "-f {$remitenteWeb}";
$enviadoCliente = @mail($correoCliente, '=?UTF-8?B?' . base64_encode($asuntoCliente) . '?=', $cuerpoHtml, $headersCliente, $paramExtra);
@mail($correoArtista, '=?UTF-8?B?' . base64_encode($asuntoArtista) . '?=', $cuerpoArtista, $headersArtista, $paramExtra);

if ($enviadoCliente) {
    echo json_encode(['ok' => true, 'mensaje' => 'Cotización enviada correctamente.']);
} else {
    http_response_code(500);
    echo json_encode([
        'ok'    => false,
        'error' => 'El servidor no pudo enviar el correo. Verifica que tengas creado contacto@ponceart.com en Hostinger.'
    ]);
}
