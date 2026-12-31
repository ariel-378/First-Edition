<?php
define( 'DB_NAME', 'wp500' );
define( 'DB_USER', 'none' );
define( 'DB_PASSWORD', 'none' );
define( 'DB_HOST', 'localhost' );
define( 'DB_CHARSET', 'utf8mb4' );
define( 'DB_COLLATE', '' );
define( 'AUTH_KEY',         'put-a-random-string-here' );
define( 'SECURE_AUTH_KEY',  'put-a-random-string-here' );
define( 'LOGGED_IN_KEY',    'put-a-random-string-here' );
define( 'NONCE_KEY',        'put-a-random-string-here' );
define( 'AUTH_SALT',        'put-a-random-string-here' );
define( 'SECURE_AUTH_SALT', 'put-a-random-string-here' );
define( 'LOGGED_IN_SALT',   'put-a-random-string-here' );
define( 'NONCE_SALT',       'put-a-random-string-here' );
$table_prefix = 'wp_';
define( 'WP_DEBUG', false );
define( 'WP_HOME', 'http://127.0.0.1:9083' );
define( 'WP_SITEURL', 'http://127.0.0.1:9083' );
define( 'DISABLE_WP_CRON', true );
define( 'WP_AUTO_UPDATE_CORE', false );
define( 'AUTOMATIC_UPDATER_DISABLED', true );
if ( ! defined( 'ABSPATH' ) ) { define( 'ABSPATH', __DIR__ . '/' ); }
require_once ABSPATH . 'wp-settings.php';
