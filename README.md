# MRSPTU Registration Portal

A simple, responsive student registration front‑end. Built with HTML, CSS, and vanilla JavaScript. Designed to match the campus color palette and support image previews for profile and signature.

![Registration form](assets/screenshot-form.png)

## Features

- Sticky left panel; right panel is the only scrollable area
- Clean, accessible form styles with keyboard focus states
- Image upload previews for profile and signature (size/type validated)
- Subject selection grid with simple submit validation
- Hidden scrollbars with rounded scroll container

## Project Structure

```text
registration/
├─ index.html
├─ style.css
├─ script.js
├─ logo.png / logo.jpg
├─ bgimg.jpg (optional background)
└─ assets/ (PNG screenshots, icons)
```

## Screenshots / PNGs

Place your PNGs in the `assets/` folder. Suggested names:

- `assets/screenshot-form.png` – main registration form
- `assets/screenshot-upload.png` – image upload preview
- `assets/icon-512.png` – app icon (if you add PWA metadata later)

Reference images in HTML like:

```html
<img src="assets/screenshot-form.png" alt="Registration form screenshot" />
```

## How to Run

Just open `index.html` in a browser.

Optional local server (for better caching and path handling). Windows PowerShell:

```powershell
# Python 3
python -m http.server 8000
# then visit http://localhost:8000
```

Alternatively, use VS Code with the "Live Server" extension and click "Open with Live Server" on `index.html`.

## Customization

- Colors: tweak CSS variables in `:root` of `style.css` (brand/accent/ink, etc.)
- Layout: adjust `--left-w` and `--nav-h` in `style.css`
- Validation: see `bindImageUpload` and submit handler in `script.js`

### Key CSS Variables (style.css)

```css
:root {
	--brand: #5fc492;          /* primary green */
	--brand-alpha: #5fc4929e;  /* green with alpha for gradients */
	--brand-secondary: #2980b9;/* blue accent */
	--accent: #1abc9c;         /* teal accent */
	--ink: #2c3e50;            /* text color */
	--bg: #ffffff;             /* page background */
	--bg-soft: #f9f9f9;        /* soft surfaces */
	--border: #dddddd;         /* borders */
	--nav-h: 64px;             /* navbar height */
	--left-w: 420px;           /* left panel width */
	--container-pad: 40px;     /* page padding */
}
```

## Accessibility

- Focus-visible outlines for interactive elements
- Keyboard activation for image upload triggers (Enter/Space)
- Reduced motion support via `prefers-reduced-motion`

## Upload Limits & Types

- Profile image: up to 2 MB; Signature: up to 1 MB
- Supported types: PNG, JPG/JPEG, WEBP, GIF
- Previews are client-side only; no files are uploaded to a server

## Browser Support

Works on modern browsers (Chrome, Edge, Firefox, Safari). Hidden scrollbars use feature-specific properties; behavior gracefully degrades if not supported.

## License

This project is provided as-is for educational/demo purposes. Add your preferred license if you plan to distribute.
