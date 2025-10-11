<?php
// mainView.php
// Handles rendering the result to the screen

function render_json($json) {
    header('Content-Type: application/json; charset=utf-8');
    echo $json;
}
