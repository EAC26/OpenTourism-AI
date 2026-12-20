# Contributing

Reproduce the issue with fictitious data. Describe expected and actual behavior and include the browser and language. For a pricing change, include a worked example and a regression test. For new labels, update all three languages.

Use Node.js 20+ to run `node --test` and `node build.js`. The runtime and build require no npm packages. Keep generated files out of commits.

For the optional browser suite, use a Python virtual environment with Playwright and a local Chromium installation.

```sh
python -m pip install playwright
python -m playwright install chromium
node build.js
python tests/browser.py
python sales_browser.py
```

Set the CHROMIUM environment variable to use another local Chromium executable. The test runs the source and bundled pages at three viewport widths with a simulated clipboard, including a denial case. It rejects HTTP requests and checks that exported quotes omit internal amounts.

Keep the public demo independent from booking platforms and payment systems. Do not contribute names, rates from private contracts, credentials or customer messages.
