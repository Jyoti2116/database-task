# mylib: Basic Arithmetic

A small CommonJS JavaScript library for addition, subtraction, multiplication,
and division. Division by zero throws an error.

## Run the demonstration

```sh
npm install
npm start
```

## Run the unit tests independently

```sh
npm test
```

The Mocha/Chai suite tests each operation and verifies the division-by-zero
error. The test command runs the test files directly; it does not run `main.js`.

## Files

- `mylib.js` exports the four arithmetic functions.
- `main.js` imports the library and prints example results.
- `test/mylib.test.js` contains the unit tests and suite lifecycle hooks.
- `docs/report.docx` is the brief report formatted using the LAB 2026 thesis
  template; `docs/report.pdf` is its printable version.
- `docs/report.html` is a browser-readable summary of the report.
