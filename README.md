# Headless WordPress PHP Preloader

This project provides a minimal PHP backend for fetching and serving WordPress post data via the WP REST API, designed for use in headless or decoupled frontends.

## Structure

- `preloader/mainController.php` — Entry point/controller. Orchestrates the request and response.
- `preloader/mainModel.php` — Contains API request logic (e.g., fetch post by slug).
- `preloader/mainView.php` — Handles output formatting (JSON response).
- `components/` — Frontend components (e.g., Vue.js) that consume the API.
- `config.js` — JavaScript config for frontend (API URL, site name, etc).

## Usage

- Make a GET request to `preloader/mainController.php?slug=your-post-slug` to fetch post data as JSON.
- Example: `http://localhost/lab/front-wp/preloader/mainController.php?slug=hello-world`

## Requirements

- PHP 7.4+
- WordPress with REST API enabled (default)
- Web server (e.g., Apache via XAMPP)

## Customization

- Adjust API URL in `mainModel.php` if your WordPress install is elsewhere.
- Extend `mainModel.php` for more endpoints (e.g., pages, categories).

## License

MIT
