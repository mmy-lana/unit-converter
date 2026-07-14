# Unit Converter (Weight, Temp, Data, Length, Area)

A compact, mobile-first utility layout built to convert everyday standard and specialized units instantly.

🚀 **Live Demo:** [https://unit-converter-gilt-two.vercel.app/](https://unit-converter-gilt-two.vercel.app/)

---

## 🛠️ Tech Stack & Architecture

*   **Framework:** Angular 22.x (using modern Standalone Components & Signals for reactive state)
*   **Styling:** Tailwind CSS v4 (using native `@tailwindcss/postcss` for lightning-fast styling)
*   **Design Pattern:** Domain-driven feature structures combined with Atomic UI primitives (Card, Input, Select)

---

## ⚡ Features

1.  **Weight Engine:** Kilogram, Gram, Milligram, Metric Ton, Pound, Ounce, and Stone.
2.  **Temperature Engine:** Celsius, Fahrenheit, and Kelvin.
3.  **Digital Storage Engine:** Byte, Kilobyte, Megabyte, Gigabyte, Terabyte, Petabyte, and Exabyte.
4.  **Length / Distance Engine:** Nanometer (chip scale), Micrometer, Millimeter, Centimeter, Meter, Kilometer, Inch, Foot, Yard, and Mile.
5.  **Area / Land Engine:** Square Meter, Square Centimeter, Square Kilometer, Hectare (Hektar), Acre, and Square Foot.

*Optimized with rounding precision safety to completely eliminate floating-point calculation artifacts.*

---

## 💻 Getting Started

### Development Server

1.  **Clone the repository and install dependencies:**
    ```bash
    npm install
    ```

2.  **Start the local development server:**
    ```bash
    ng serve
    ```

3.  Once running, open your browser and navigate to `http://localhost:4200/`.

---

## 📦 Production & Deployment

### Building

To compile the production-optimized build artifacts:
```bash
ng build
```
The optimized assets will be outputted to the `dist/unit-converter/browser` directory.

### Deployment Configuration
The repository includes out-of-the-box support for:
*   **Vercel** via `vercel.json` rewrite routing
*   **Netlify** via `netlify.toml` rewrite routing
