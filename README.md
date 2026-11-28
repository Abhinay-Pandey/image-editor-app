# Image Editor Pro

A browser-based image resizing and compression tool designed for Indian competitive examination applications. It helps users prepare photos and signatures to match common exam-specific dimensions and file-size limits.

**Live application:** [https://editworks.netlify.app/](https://editworks.netlify.app/)

## Features

- Resize images to exact pixel dimensions
- Compress photos and signatures to a target file size
- Use presets for MP ESB, BPSSC, SSC, UPSC, IBPS, RRB, NEET, and JEE
- Configure separate requirements for photos and signatures
- Crop images with a visual crop and resize tool
- Rotate images before processing
- Lock or unlock the image aspect ratio
- Export processed images as JPEG, PNG, or WebP
- Compare original and processed file sizes
- Upload images by browsing or dragging and dropping
- Use the application in either light or dark mode
- Process images entirely in the browser

## Supported Exam Presets

| Exam | Photo (pixels) | Photo size (KB) | Signature (pixels) | Signature size (KB) |
|---|---:|---:|---:|---:|
| MP ESB | 200 × 230 | 20–200 | 140 × 60 | 10–50 |
| BPSSC | 200 × 230 | 20–50 | 140 × 60 | 10–20 |
| SSC | 100 × 120 | 20–50 | 40 × 60 | 10–20 |
| UPSC | 200 × 300 | 20–300 | 150 × 60 | 10–40 |
| IBPS | 200 × 230 | 20–50 | 140 × 60 | 10–20 |
| RRB | 138 × 177 | 20–50 | 140 × 60 | 10–20 |
| NEET | 200 × 230 | 10–200 | 140 × 60 | 4–30 |
| JEE | 200 × 230 | 10–200 | 140 × 60 | 4–30 |

> Presets are provided as convenient starting points. Always verify the latest requirements on the official exam application portal before submitting a document.

## How It Works

1. Select **Exam Preset** mode or switch to **Custom Mode**.
2. Choose an exam and whether the image is a photo or signature.
3. Upload a JPG, PNG, or WebP image, up to 10 MB.
4. Optionally rotate or crop the image.
5. Choose an output format and compression quality.
6. Process the image and review its dimensions and file size.
7. Download the resulting image.

## Privacy

Image processing happens locally in the user's browser through HTML Canvas APIs. Uploaded images are not sent to an application server.

## Technology Stack

- React 18
- Create React App
- Tailwind CSS
- PostCSS
- Pica
- CompressorJS

## Getting Started

### Prerequisites

- Node.js 16 or newer
- npm

### Installation

```bash
git clone https://github.com/Abhinay-Pandey/image-editor-app.git
cd image-editor-app
npm install
```

### Run Locally

```bash
npm start
```

The application will open at [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
```

The optimized build is generated in the `build` directory.

### Run Tests

```bash
npm test
```

## Project Structure

```text
src/
├── App.js          # Main application and image-processing logic
├── App.css         # Component-specific styles
├── index.css       # Global and Tailwind-related styles
├── index.js        # React application entry point
└── App.test.js     # React test setup
public/
├── index.html      # HTML template
└── manifest.json   # Web app metadata
```

## Contributing

Contributions are welcome. Before submitting a pull request:

1. Create a feature or bug-fix branch.
2. Keep changes focused and consistent with the existing code style.
3. Test the application and its responsive behavior.
4. Update documentation when user-facing behavior changes.

## License

No license is currently specified for this repository.

## Author

Created by [Abhinay Pandey](https://github.com/Abhinay-Pandey).
