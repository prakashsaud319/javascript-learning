# 04 — DOM Practice

First create `index.html` in this folder with exactly this content:

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>04 — DOM Practice: Discharge Calculator</title>
<style>
  body { font-family: system-ui, sans-serif; max-width: 560px; margin: 2rem auto; padding: 0 1rem; }
  label { display: block; margin: 0.75rem 0 0.25rem; }
  input { width: 100%; padding: 0.5rem; font-size: 1rem; }
  button { margin-top: 1rem; padding: 0.6rem 1.2rem; font-size: 1rem; cursor: pointer; }
  #result { margin-top: 1rem; font-size: 1.15rem; font-weight: 600; }
</style>
</head>
<body>
  <h1>Discharge Calculator</h1>
  <p>Continuity equation: Q = A × V. Finish the TODOs in script.js so the button works.</p>

  <label for="area">Cross-sectional area A (m²)</label>
  <input id="area" type="number" step="any" value="3">

  <label for="velocity">Velocity V (m/s)</label>
  <input id="velocity" type="number" step="any" value="1.5">

  <button id="calcBtn">Calculate Q</button>

  <p id="result"></p>

  <script src="script.js"></script>
</body>
</html>
```

Then open `index.html` in your browser and complete the exercises in `script.js`. With the default inputs (A = 3, V = 1.5) the result should read **Q = 4.5 m³/s**.
