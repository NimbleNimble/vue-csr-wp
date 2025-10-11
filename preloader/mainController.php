<?php
require_once __DIR__ . '/mainModel.php';
require_once __DIR__ . '/mainView.php';

// Imports the page.
// TODO: /include/pages/home.php

// The page may include this component as part of its layout or functionality.
// TODO: /include/component/header.php
// TODO: /include/component/footer.php


$slug = isset($_GET['slug']) ? $_GET['slug'] : '';
$json = get_post_by_slug($slug);
render_json($json);
