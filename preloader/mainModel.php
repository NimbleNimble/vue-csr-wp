<?php
// mainModel.php
// Handles API request functions

function get_post_by_slug($slug) {
    $API_URL = 'http://localhost/wordpress/wp-json/wp/v2';
    if ($slug) {
        $apiURL = "$API_URL/posts?slug=$slug";
        $response = file_get_contents($apiURL);
        if ($response !== false) {
            return $response;
        } else {
            return json_encode(['error' => 'Error fetching post.']);
        }
    } else {
        return json_encode(['error' => 'Slug not provided.']);
    }
}
