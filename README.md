# OpenTourism AI

**Offline quotes and sales tracking for small tour operators.** Turn a short inquiry into a group estimate covering up to 20 services in Portuguese, Mexican Spanish or English. Review operating costs separately and copy a customer message without sending the inquiry to an external service.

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

The copied and printed quote excludes internal costs, commission and inquiry text. Never enter private data into a service name. Avoid sharing full-screen captures. The app never contacts suppliers, charges customers, fetches rates or sends messages. Only explicitly saved sales persist. Refreshing discards unsaved work.

## Sales desk · Minhas vendas · Mis ventas

**Português** — Selecione **Começar do zero**, preencha os passeios e escolha **Salvar neste navegador**. Em **Minhas vendas**, pesquise o grupo, filtre retornos e abra uma venda para atualizar o valor acumulado. Confirme cada serviço com o fornecedor antes de imprimir um voucher. Os dados e as cópias são locais e sem criptografia. Exporte uma cópia antes de mudar de arquivo ou dispositivo.

**Español** — Selecciona **Empezar de cero**, captura los tours y pulsa **Guardar en este navegador**. En **Mis ventas** busca el grupo, filtra seguimientos y abre la venta para actualizar el monto acumulado. Verifica cada servicio con el proveedor antes de imprimir el voucher. Los datos y las copias son locales y sin cifrar. Exporta una copia antes de cambiar de archivo o dispositivo.

1. Start fresh and complete a valid quote. Add a group alias, optional next contact date and stage, then select **Save in this browser**. Sample quotes cannot be saved. One saved record represents one entire itinerary. Split partially confirmed groups into separate records.
2. In **Sales desk**, find a group or service. Follow-ups are sorted by date. The due filter uses the device calendar, includes today and excludes cancellations. No notifications are scheduled. For sent and confirmed records, prepare and edit a local message, then copy it manually. Editing a message does not update its stage.
3. Enter a **cumulative** USD amount received net of refunds. A second payment of USD 25 after USD 50 means entering USD 75. Received funds require a confirmed or cancelled record. The calculator rejects overpayments. Cancelled balances remain visible separately for review.
4. Confirm only after independently verifying every service. A date and supplier reference are required for each. Optional times are local to the destination. Print the service voucher from an unchanged saved confirmation. It includes service names, dates, times, party sizes and references. It excludes private aliases, costs, commissions and payment amounts. It is a summary of manual entries and provides no independent proof of booking or payment.
5. **Export backup** before moving devices, changing files or clearing site data. Import adds only absent IDs. Matching IDs are skipped even if the incoming record is newer. This is a local tool for one operator, with no cloud sync or multi-user locking. Avoid editing simultaneously in different tabs.

| Metric | Basis |
| --- | --- |
| Sent quotes | Current sent stage only |
| Confirmed sales | Total booked value of confirmed records |
| Received / Outstanding | Cumulative receipts / confirmed value less those receipts |
| Estimated net | Confirmed value less entered costs and projected commissions, even on unpaid sales |
| Cancellation review | Positive receipts remaining on cancelled records |

Dashboard totals cover all saved entries regardless of search filters. They are not a bank balance. Each record retains the 20 most recent save summaries. History is editable local data, not an audit trail. Browser storage can be limited, disabled or cleared, particularly for local files. Backups and stored data are **unencrypted**. Use a private device and aliases, never payment credentials, identity documents or raw customer messages.

## Discount simulator · v0.5.0

**Português** — Em cada passeio, preencha a margem mínima e o campo **Desconto autorizado até (%)**. Toque em **Simular desconto máximo** para comparar o preço e o saldo. Só **Aplicar à cotação** muda a oferta. Confirme as condições do fornecedor antes de enviar.

**Español** — En cada tour, indica el margen mínimo y el **Descuento autorizado hasta (%)**. Pulsa **Simular descuento máximo** para comparar el precio y el saldo. Solo **Aplicar a la cotización** cambia la oferta. Verifica las condiciones con el proveedor antes de enviarla.

**English** — Enter the minimum margin and authorized cap per tour, then select **Preview maximum discount**. Review the proposed customer total, savings and net amount. **Apply to quote** edits only that service. It does not save, send or charge anything.

- Leave the cap blank for manual quoting with no cap check or simulation. Existing records start blank. Enter zero to disallow discounts. A discount above a specified cap blocks quote output and saving until corrected. Saving below the margin target still allows a manual override.
- A cap is an operator entry, not a supplier authorization or a permission system. Anyone editing the quote can change it. Use only for continuous percentage discounts with a fixed commission rate. Verify tiers, package rules and payment conditions separately. Backups contain the internal cap. Earlier versions may discard it.
- The engine checks rates in steps of 0.01 percentage point from the cap down, with a maximum of 10,001 candidates per explicit simulation. For each positive total it rounds the discount and commission to cents before testing the exact target. Rounding can make adjacent results alternate between pass and fail. Fees are never discounted. If no cent can be saved the tool suggests 0% when feasible.
- In the example below set the margin and cap to 20%. At 19.44% off, the customer pays USD 208.34 and USD 41.67 remains. At 19.45%, USD 41.65 remains against a minimum of USD 41.67. No changed price appears on the customer quote until applied.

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

Version **0.5.0** includes optional local sales records, tracking, supplier references, reviewable follow-up drafts and printable service vouchers. The application runs offline and makes no adoption claims. See [SECURITY.md](SECURITY.md) for storage limitations and [CONTRIBUTING.md](CONTRIBUTING.md) for test instructions.

### Seller review in 0.4.0

1. Export your existing JSON backup before switching browser or HTML file. Import it in the sales desk. Earlier records default to an empty seller code and a 0% target. Older versions may discard the new fields.
2. Set an optional seller code per group (up to 16 letters A–Z, digits, hyphens or underscores). Set each service's target margin and commission manually. The target is stored with that quote, not across the catalog.
3. The margin uses the service total after discount including fees, less group costs and rounded commission, divided by the total. The display truncates to two decimal places. A shortfall is the extra **net** needed at today's total, not a recommended price increase. Saving below target as sent or confirmed requires acknowledgement. Copying and printing remain available.
4. Expand seller performance in the sales desk. The share confirmed is a snapshot of confirmed divided by sent plus confirmed across all records, independent of search. It is not a historical win rate. Estimated commissions on confirmed bookings move from pending to fully collected only when the entire group balance reaches zero. No money moves. A cancellation removes the booking from seller totals. Review funds separately.
5. Search by seller code to inspect individual records. Sent quotes without follow-up dates have a reminder. Codes and margins stay out of customer messages and vouchers but are included in unencrypted local backups.
