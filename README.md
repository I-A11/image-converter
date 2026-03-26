# Browser Image Converter

A simple client-side web app to convert images directly in your browser.

## Features

- Upload an image file from your device
- Convert to one of these output formats:
  - PNG (`image/png`)
  - JPEG (`image/jpeg`)
  - WebP (`image/webp`)
- Download the converted file with a matching filename
- Fully browser-based (no backend required)

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript
- Canvas API (`canvas.toBlob`) for conversion

## Project Structure

- `index.html` – App UI
- `styles.css` – App styling
- `app.js` – Conversion logic

## How to Run

Because this is a static project, you can run it in either of these ways:

### Option 1: Open directly

1. Open `index.html` in your browser.

### Option 2: Run with a local server (recommended)

From the project folder:

```bash
python3 -m http.server 5500
```

Then open:

```text
http://localhost:5500
```

## How to Use

1. Click **Choose File** and select an image.
2. Select output format (PNG, JPEG, or WebP).
3. Click **Convert**.
4. Click **Download Converted Image**.

## Notes

- Image conversion happens locally in your browser.
- Very large images may take longer to process depending on your device.
- JPEG/WebP output uses quality `0.92` in the current implementation.

## Future Improvements (Optional)

- Add image preview before/after conversion
- Add output quality control
- Add drag-and-drop upload
- Add batch conversion support
