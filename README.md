# OpenTourism AI

**Offline itinerary quotes for small tour operators.** Turn a short inquiry into a group estimate covering up to 20 services in Portuguese, Mexican Spanish or English. Review operating costs separately and copy a customer message without sending the inquiry to an external service.

[Guia em português](docs/pt-BR.md) · [Guía en español](docs/es-MX.md) · [Contributing](CONTRIBUTING.md) · [MIT](LICENSE)

## Try it

Get the **OpenTourism-AI.html** attachment from the [latest release](https://github.com/EAC26/OpenTourism-AI/releases/latest). Save it and open it in a browser with JavaScript enabled. Alternatively, extract the source archive and open **index.html** alongside its other files. No server, account or API key is required.

1. Pick the customer's language. The initial example keeps a visible sample label in copied and printed quotes. **Choose Start fresh before preparing a real offer.** This clears all sample fields.
2. Enter a service name or review a suggestion from a short inquiry. A suggestion only changes the title. Confirm the date, quantities and prices yourself.
3. For each service enter a count from 0 to 999 for each category, with 1–999 guests total. Both the price and fee are **per person**. Set a free child's price to zero and enter any applicable fee separately. Confirm age rules with your supplier.
4. Enter a discount percentage, the complete group cost for this service (including supplier fees but excluding sales commission), and the applicable commission percentage. The cost field is required. Enter zero only for a known zero cost.
5. Add other services if needed. The total includes **all** listed services. Quote mutually exclusive options separately.
6. Select USD or supply the number of BRL or MXN per USD. Review the remaining amount per service and overall. Negative values are highlighted.
7. Copy the message or use **Print or save PDF**. The browser controls PDF availability. Disable browser headers and footers to avoid exposing file paths. If copying is blocked, select the message displayed below the buttons.

The copied and printed quote excludes internal costs, commission and inquiry text. Never enter private data into a service name. Avoid sharing full-screen captures. The app does not save a history, confirm bookings, fetch rates or send messages. Refreshing closes your current draft.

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

At the example rate of 5.25 BRL per USD, the estimate is BRL 1,212.75. The remaining amount only reflects entered expenses. A negative result is displayed in red. Discounts apply to the combined adult and child prices before fees. Commissions apply to the discounted amount plus fees. Verify your supplier terms before using them.

### Mixed-party example

Two adults at USD 80, a child at USD 40 and a 10% discount give USD 180 before fees. Two adult fees of USD 5 and one child fee of USD 2 bring this service to USD 192. Add a second service for USD 39 and the quote totals USD 231. No guest count is added across services because attendance can differ.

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

- [quote.js](quote.js) uses integer cents and BigInt arithmetic. Percentages have two fractional digits and FX rates up to four. Discounts and commissions round half up per service. FX conversion rounds once on the grand total. The original calculate function remains available for single-service use.
- [app.js](app.js) renders the editor and builds outgoing text from an explicit list of fields. The service name is copied as entered. Never put internal details in it.
- Guest counts range from 1 to 999. Enter decimals with a dot or comma and no thousands separators. Each monetary input is capped at USD 99,999,999.99. A zero total or invalid input blocks copying.
- [Core tests](tests), [itinerary tests](itinerary.test.js) and browser checks cover arithmetic, invalid data, classification, language switching, private fields and clipboard fallback.

## Project status

Version **0.2.0** adds mixed groups, multiple services, optional service dates and customer-only printing. No adoption or usage claims. Current limitations include manual rate entry, no persistent drafts and no automatic verification of child eligibility. See [SECURITY.md](SECURITY.md) before sharing example data.
