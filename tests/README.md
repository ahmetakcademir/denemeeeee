# Catalogue checks

Build the static site with `npm run build -- --webpack`. From the repository root, serve `out` on loopback with a static server that supports concurrent requests. The checks use Python 3, Playwright for Python and an installed Chrome in a fresh headless profile. They only accept a localhost or loopback URL.

```sh
python tests/catalogue.py http://127.0.0.1:4186 ../proof
python tests/scroll.py http://127.0.0.1:4186 ../timings
```

Use `--phone`, `--desktop` or `--matrix` to run the respective subsets in separate output directories. The first two open every Turkish product gallery. The matrix also covers English, German and French at selected sizes. `--quick` skips the full gallery pass and the additional languages.

The catalogue run writes screenshots and a JSON report. An assertion, overflow, unexpected HTTP failure or browser error produces a nonzero exit code. The scroll probe uses the normal motion setting and records animation callback intervals in milliseconds, main-thread tasks, image requests and layout shifts. The probe uses a local server. It does not measure physical display refresh rates, mobile hardware, CDN performance or real-user network latency. No enquiry is sent.
