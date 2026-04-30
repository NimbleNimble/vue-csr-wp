# Nimble — Headless WordPress Frontend

This project provides a Vue.js (CSR) headless frontend integrated with the NimbleNimble.com WordPress backend via the WP REST API.

## Structure

- `preloader/mainController.php` — Entry point/controller. Orchestrates the request and response.
- `preloader/mainModel.php` — Contains API request logic (e.g., fetch post by slug) from the Nimble WordPress instance.
- `preloader/mainView.php` — Handles output formatting (JSON response).
- `components/` — Vue.js frontend components (HelloComponent, PostComponent).
- `config.js` — JavaScript config for the frontend (API URL pointing to nimblenimble.com, site name).
- `main.js` — Vue app entry point with router and layout (header, nav, footer).
- `index.php` — HTML shell that loads Vue and the app.

## Usage

- The frontend fetches content from `https://nimblenimble.com/wp-json/wp/v2`.
- To fetch a post server-side: `GET preloader/mainController.php?slug=your-post-slug`
- Example: `https://nimblenimble.com/lab/front-wp/preloader/mainController.php?slug=servicos`

## Requirements

- PHP 7.4+
- WordPress with REST API enabled (nimblenimble.com)
- Web server (e.g., Apache or Nginx)

## Customization

- Adjust API URL in `config.js` (frontend) and `preloader/mainModel.php` (backend) if the WordPress instance changes.
- Extend `mainModel.php` for more endpoints (pages, categories, custom post types).
- Update `components/HelloComponent.js` to reflect homepage content changes.

## License

MIT
