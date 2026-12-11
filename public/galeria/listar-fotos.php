<?php
/**
 * ============================================================================
 * LECTOR AUTOMÁTICO + DESCRIPCIONES INDIVIDUALES — PONCE.ART
 * ============================================================================
 * Lee automáticamente las fotos que existan en tus carpetas de Hostinger
 * y busca su título y descripción personal en `galeria/descripciones.json`.
 * Si borras una foto o subes una nueva sin descripción, nunca se buguea.
 */
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

$categorias = [
    'retratos' => 'Retratos',
    'parejas'  => 'Parejas',
    'animales' => 'Animales',
    'cultura'  => 'Cultura',
    'paisajes' => 'Paisajes'
];

$baseDir = __DIR__;
$obrasEncontradas = [];

// 1. Cargar descripciones personales desde descripciones.json (si existe)
$descripciones = [];
$rutaDesc = $baseDir . DIRECTORY_SEPARATOR . 'descripciones.json';
if (file_exists($rutaDesc)) {
    $json = json_decode(file_get_contents($rutaDesc), true);
    if (is_array($json)) {
        // Ignoramos mayúsculas/minúsculas en el nombre del archivo para evitar errores
        $descripciones = array_change_key_case($json, CASE_LOWER);
    }
}

// 2. Escanear solo las imágenes que existen físicamente en cada carpeta
foreach ($categorias as $carpeta => $nombreCategoria) {
    $rutaCarpeta = $baseDir . DIRECTORY_SEPARATOR . $carpeta;
    if (is_dir($rutaCarpeta)) {
        $archivos = scandir($rutaCarpeta);
        foreach ($archivos as $archivo) {
            if ($archivo === '.' || $archivo === '..') continue;
            $ext = strtolower(pathinfo($archivo, PATHINFO_EXTENSION));
            if (in_array($ext, ['jpg', 'jpeg', 'png', 'webp'])) {
                $nombreSinExt = pathinfo($archivo, PATHINFO_FILENAME);
                $claveArchivo = strtolower($archivo);
                $personal = $descripciones[$claveArchivo] ?? null;

                // Si existe título/descripción personal en descripciones.json lo usa; si no, usa el respaldo
                $tituloFinal = !empty($personal['titulo'])
                    ? $personal['titulo']
                    : ucwords(str_replace(['-', '_'], ' ', $nombreSinExt));

                $tecnicaFinal = !empty($personal['tecnica'])
                    ? $personal['tecnica']
                    : 'Dibujo en Grafito · Hiperrealismo';

                $obrasEncontradas[] = [
                    'id'        => $carpeta . '-' . $nombreSinExt,
                    'titulo'    => $tituloFinal,
                    'categoria' => $nombreCategoria,
                    'imagen'    => './galeria/' . $carpeta . '/' . rawurlencode($archivo),
                    'tecnica'   => $tecnicaFinal
                ];
            }
        }
    }
}

echo json_encode([
    'automatico' => true,
    'obras'      => $obrasEncontradas
], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);