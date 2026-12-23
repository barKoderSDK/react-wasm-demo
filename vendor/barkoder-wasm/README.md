# barKoder Web Barcode Scanner SDK

Add enterprise-grade barcode scanning to **websites and web apps** with the official barKoder Web SDK. The barKoder scanning engine runs in the browser as WebAssembly, so a page can scan from the device camera or from images with nothing to install, on desktops, phones and tablets alike.

barKoder supports the common 1D and 2D symbologies together with advanced modes for difficult real-world barcodes, multi-code capture and augmented-reality overlays.


## Quick links

- **Web Barcode Scanner SDK:** [https://barkoder.com/barcode-scanner-sdk/platforms/wasm](https://barkoder.com/barcode-scanner-sdk/platforms/wasm)
- **Web SDK documentation:** [https://barkoder.com/docs/v1/barkoder-web-sdk](https://barkoder.com/docs/v1/barkoder-web-sdk)
- **Installation guide:** [https://barkoder.com/docs/v1/barkoder-web-sdk/web-sdk-guide-installation](https://barkoder.com/docs/v1/barkoder-web-sdk/web-sdk-guide-installation)
- **Examples:** [https://barkoder.com/docs/v1/barkoder-web-sdk/web-sdk-examples](https://barkoder.com/docs/v1/barkoder-web-sdk/web-sdk-examples)
- **API reference:** [https://barkoder.com/docs/v1/barkoder-web-sdk/web-sdk-for-barkoder-api-reference](https://barkoder.com/docs/v1/barkoder-web-sdk/web-sdk-for-barkoder-api-reference)
- **Constants (`Barkoder.constants`):** [https://barkoder.com/docs/v1/barkoder-web-sdk/web-sdk-for-barkoder-api-reference#enums](https://barkoder.com/docs/v1/barkoder-web-sdk/web-sdk-for-barkoder-api-reference#enums)
- **Common pitfalls:** [https://barkoder.com/docs/v1/barkoder-web-sdk/wasm-most-common-pitfalls](https://barkoder.com/docs/v1/barkoder-web-sdk/wasm-most-common-pitfalls)
- **Live demo:** [https://barkoder.com/react-wasm-demo](https://barkoder.com/react-wasm-demo) (source: [https://github.com/barKoderSDK/react-wasm-demo](https://github.com/barKoderSDK/react-wasm-demo))
- **Free trial:** [https://barkoder.com/trial](https://barkoder.com/trial)

## Key capabilities

Depending on the license and configuration, the SDK supports capabilities such as:

- 30+ 1D and 2D barcode symbologies, including QR Code, Data Matrix, PDF417, Code 128, Code 39, EAN/UPC, Aztec, DotCode, GS1 DataBar, MaxiCode and postal codes
- [Direct Part Marking (DPM) scanning](https://barkoder.com/barcode-scanner-sdk/dpm) for Data Matrix and QR codes marked on metal, plastic and other industrial surfaces
- [Batch MultiScan](https://barkoder.com/barcode-scanner-sdk/batch-multiscan) for decoding multiple barcodes in a single camera view
- [AR mode](https://barkoder.com/barcode-scanner-sdk/augmented-reality): live overlays on the barcodes in the camera view
- [VIN barcode scanning](https://barkoder.com/barcode-scanner-sdk/vin-scanning), [DeBlur](https://barkoder.com/barcode-scanner-sdk/deblur), [MatrixSight](https://barkoder.com/barcode-scanner-sdk/matrixsight), [Segment Decoding](https://barkoder.com/barcode-scanner-sdk/segment-decoding) and [PDF417-LineSight](https://barkoder.com/barcode-scanner-sdk/pdf417-linesight) for damaged, deformed and blurry barcodes
- [Data parsers](https://barkoder.com/barcode-scanner-sdk/data-parsers) for GS1, AAMVA (US/Canadian driver's licenses), South African driver's licenses and boarding passes
- Continuous scanning, image scanning and a configurable region of interest
- On-device decoding: camera frames and images stay in the browser

## Requirements

- **Browser:** Chrome 67+, Firefox 69+, Edge 79+, Safari 14+, iOS Safari 14+. Browsers with WebAssembly SIMD load `barkoder.wasm`; the others (such as Safari before 16.4) load `barkoder_nosimd.wasm`.
- **HTTPS** (or `localhost`): browsers only give camera access to secure pages, and the user must allow the camera.
- **Server:** serve the `.wasm` files with the MIME type `application/wasm`.

## Installation

Install from npm:

```bash
npm install barkoder-wasm
```

or copy the package's files into your site. Keep the JavaScript and the `.wasm` files of one release together: the JavaScript carries the glue code for its own wasm, so it will not work with a wasm from another release, or the reverse.

By default the SDK loads the `.wasm` files from the page's own directory. To keep them elsewhere, pass their folder as `wasmPath` (below). With a bundler, `require('barkoder-wasm')` (or `import`) brings in the JavaScript only: copy the two `.wasm` files to the folder your site serves (for example `public/`).

## Quick start

```html
<div id="barkoder-container" style="width: 100%; height: 400px;"></div>
<button id="scan">Scan</button>

<script src="barkoder-umd.js"></script>
<script>
	let Barkoder;

	BarkoderSDK.initialize("your_license_key_here").then((sdk) => {
		Barkoder = sdk;
		const Decoders = Barkoder.constants.Decoders;
		Barkoder.setEnabledDecoders(Decoders.QR, Decoders.Datamatrix, Decoders.Code128, Decoders.Ean13, Decoders.PDF417);
		Barkoder.setDecodingSpeed(Barkoder.constants.DecodingSpeed.Normal);
	}).catch((error) => console.error("barKoder:", error));

	document.getElementById("scan").addEventListener("click", () => {
		Barkoder.startScanner((result) => {
			if (result.resultsCount > 0) alert(result.barcodeTypeName + "\n" + result.textualData);
		});
	});
</script>
```

- `startScanner()` shows the camera in the element with the id `barkoder-container`. Give that element a size; without one the SDK falls back to half the window. `stopScanner()` stops the camera.
- To decode an image instead: `const result = await Barkoder.scanImage("photo.jpg");`, or `scanFromLocalFileSystem(fileInput.files, callback)` for files the user picks.
- With more than one barcode in a result (see `setMaximumResultsCount`), they are in `result.results`.
- `initialize()` is called once per page. It rejects with a name such as `"WasmDownloadError"` (the `.wasm` file could not be downloaded: wrong path or MIME type), `"WasmLoadError"` or `"LicenseKeyError"`.

For framework integrations, see the [React](https://barkoder.com/docs/v1/barkoder-web-sdk/web-sdk-examples/reactjs-integration-example-wasm), [Angular](https://barkoder.com/docs/v1/barkoder-web-sdk/web-sdk-examples/angular-integration-example-wasm) and [Next.js](https://barkoder.com/docs/v1/barkoder-web-sdk/web-sdk-examples/barkoder-web-sdk-nextjs-integration) examples.

## Configuration

`BarkoderSDK.initialize(key, options)` takes these options:

| Option | What it does |
| --- | --- |
| `wasmPath` | Where the `.wasm` files are. A folder (`"lib/"`, or `"lib/?v=2"` with a cache-busting query) is where each file is loaded from under its own name, with the query carried over (`lib/barkoder.wasm?v=2`, `lib/barkoder_nosimd.wasm?v=2`). A path with `.wasm` in it is one file, used for every browser: browsers without WebAssembly SIMD can't start then, so prefer the folder. |
| `obtainVersionedBinary` | Adds `?v=<version>` to the `.wasm` URL, so browsers fetch the new file after an update. |
| `maxThreads`, `useMainThreadOnly` | The number of decoder workers (1 to 4, at most the device's cores), or decoding on the page's own thread with no workers. |
| `canvasPreview` | `true` / `false` turns the canvas camera preview on or off (by default it is used on iOS only). |
| `licenseServerTimeout`, `licenseLateResponseEnabled` | How long `initialize()` waits for the license server (1 to 60 s, default 1), and whether a later answer is still applied (then the `"licenseCheck"` event fires). |
| `deviceId` | Your own name for the device (a station name, an MDM serial), shown in the barKoder portal next to the device's id. |

After `initialize()`, settings are made on the returned `Barkoder` object: one call per setting, all at once with `configureBarkoder()`, or from a JSON template with `applyTemplate()`. See the [API reference](https://barkoder.com/docs/v1/barkoder-web-sdk/web-sdk-for-barkoder-api-reference), its [templates section](https://barkoder.com/docs/v1/barkoder-web-sdk/web-sdk-for-barkoder-api-reference#applytemplate), the [result fields](https://barkoder.com/docs/v1/barkoder-web-sdk/web-sdk-for-barkoder-api-reference#result-models), [extra metadata in results](https://barkoder.com/docs/v1/barkoder-web-sdk/web-sdk-for-barkoder-api-reference/extra-metadata-in-results) and the [AR mode example](https://barkoder.com/docs/v1/barkoder-web-sdk/web-sdk-examples/how-to-enable-ar-mode). `barkoder-umd.d.ts` declares every call of this release.

## Trial license

You can evaluate barKoder in your own application with a free trial license (30 days, up to 25 devices):

**[Get a free barKoder SDK trial](https://barkoder.com/trial)**

The SDK can be initialized without a valid license for integration testing, but results are then partially masked: the text starts with "(Unlicensed)" and shows only part of the data. `Barkoder.getLicenseInfo()` and `Barkoder.isBarcodeTypeLicensed()` tell whether scanning is licensed.

Do not publish a trial license in a production application or public source repository.

## Support

Need help with integration or testing?

- Documentation: [https://barkoder.com/docs/v1/home](https://barkoder.com/docs/v1/home)
- Technical support: [support@barkoder.com](mailto:support@barkoder.com)
- Sales and licensing: [sales@barkoder.com](mailto:sales@barkoder.com)

## License

This package, including the barKoder scanning engine, is proprietary software of barKoder OOD, licensed under the [barKoder End User License Agreement](https://barkoder.com/eula) (see `LICENSE.txt`). A valid licence key is required; get a free trial key at [barkoder.com/trial](https://barkoder.com/trial).
