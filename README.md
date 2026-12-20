# OpenTourism AI

**An offline quote editor for small tour operators.** Turn a short inquiry into a group estimate in Portuguese, Mexican Spanish or English. Review operating costs separately and copy a customer message without sending the inquiry to an external service.

[Guia em português](docs/pt-BR.md) · [Guía en español](docs/es-MX.md) · [Contributing](CONTRIBUTING.md) · [MIT](LICENSE)

## Try it

Download and extract the project. Open **index.html** in a modern browser with JavaScript enabled. Keep the adjacent files together. No server, account, API key or package installation is required.

1. Pick the customer's language. Open the suggestion panel and try “We need an airport transfer”. Review the proposed service before using it.
2. Replace every example value with a verified price, group size, fee and discount. Changing the service name does **not** load prices.
3. Select USD or enter the number of MXN or BRL per USD. Only the group total is converted.
4. Enter the total cost of the group and the applicable commission percentage. Check the remaining amount before copying.
5. Copy and review the quote. If the browser denies clipboard access, select the displayed text manually.

Only the customer message excludes internal figures. **Do not share a full-screen capture** of the editor. The app does not save a history, make bookings, check inventory, fetch rates or send messages. All example prices, costs and exchange rates are synthetic.

## Worked example

| Line | Calculation | USD |
| --- | --- | ---: |
| Base | 3 guests × 80 | 240.00 |
| Discount | 10% of base | −24.00 |
| Fees | 3 guests × 5 | 15.00 |
| **Customer total** | 240 − 24 + 15 | **231.00** |
| Internal commission | 8% of total | 18.48 |
| Internal costs | Whole group, including any supplier fees | 150.00 |
| **Remaining** | 231 − 18.48 − 150 | **62.52** |

At the example rate of 5.25 BRL per USD, the estimate is BRL 1,212.75. The remaining amount only reflects entered expenses. A negative result is displayed in red. These formulas are configurable inputs for a single service with one price per guest. Verify your supplier terms before using them.

## What the classifier does

The local nearest-neighbor classifier in [matcher.js](matcher.js) compares sets of normalized words against a small collection of labeled, synthetic examples using cosine similarity. It suggests one of four sample services. It abstains on zero overlap or when the second score reaches 75% of the first. It cannot infer dates, price, guest count or availability. Suggested destinations may be wrong. No generative model, telemetry or external inference API is used.

## Run checks and build one portable file

With Node.js 20 or later, run from the repository root:

```sh
node --test
node build.js
```

Open **dist/OpenTourism-AI.html** to try the standalone version. The build inlines CSS and scripts and fails if it detects remaining asset references. GitHub Actions runs the unit tests and build on pushes and pull requests. See [CONTRIBUTING.md](CONTRIBUTING.md) for optional browser tests.

## Implementation notes

- [quote.js](quote.js) uses integer cents and BigInt arithmetic. Percentages have two fractional digits and FX rates up to four. Discount, commission and conversion each round half up once at group level.
- [app.js](app.js) renders the editor and builds outgoing text from an explicit list of fields. The service name is copied as entered. Never put internal details in it.
- Guest counts range from 1 to 999. Enter decimals with a dot or comma and no thousands separators. Each monetary input is capped at USD 99,999,999.99. A zero total or invalid input blocks copying.
- [tests](tests) covers arithmetic, invalid data, classification, language switching, private fields and clipboard fallback.

## Project status

Initial release **0.1.0**. No adoption or usage claims. Areas for future work include distinct adult and child prices, multiple services per quote and evaluation against a larger multilingual dataset. See [SECURITY.md](SECURITY.md) before sharing example data.
