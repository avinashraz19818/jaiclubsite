<?php
// Serves the JS config for /web/config (see .htaccess rewrite rule).
// Without this file, /web/config?_key=... returned 404 and window._domain
// was never set on the page.
header('Content-Type: application/javascript; charset=utf-8');
header('Cache-Control: no-store');
$origin = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off' ? 'https' : 'http')
        . '://' . ($_SERVER['HTTP_HOST'] ?? 'localhost');
$api = $origin . '/deepanshu';
?>
window._domain={"checkApiDomain":false,"checkApk":true,"VITE_SAAS_API_URL":"","VITE_SAAS_JSON_URL":"","VITE_BAST_URL":"<?php echo $api; ?>","VITE_API_URL":"<?php echo $api; ?>","pwaDomain":""};
