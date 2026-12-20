"""Run after node build.js, with Python Playwright and Chromium installed."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def check(page, file, lang, width):
    page.set_viewport_size({"width": width, "height": 844})
    page.goto(file.as_uri())
    page.select_option("#lang", lang)
    assert page.inner_text("#total") in ("USD 231.00", "USD 231,00")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.click("summary")
    page.fill("#request", "Quero um passeio de cenotes")
    page.click("#detect")
    page.click("#apply")
    assert "cenot" in page.inner_text("#tour").lower()
    page.select_option("#currency", "MXN")
    assert page.is_disabled("#copy")
    page.fill("#rate", "17,25")
    assert "MXN" in page.inner_text("#converted")
    page.fill("#service", "<b>Example</b>")
    assert not page.locator("#tour b").count()
    page.fill("#cost", "9876")
    assert page.locator("#balance.negative").count() == 1
    page.click("#copy")
    page.wait_for_function("window.copied || !document.querySelector('#fallback').hidden")
    msg = page.evaluate("window.copied || document.querySelector('#fallback').value")
    assert page.inner_text("#mark") in msg
    assert "<b>Example</b>" in msg and "MXN" in msg and "231" in msg
    for field in ["payout", "balance"]:
        assert page.inner_text("#" + field) not in msg
    assert "9876" not in msg and "Quero" not in msg
    page.fill("#price", "-1")
    assert page.is_disabled("#copy") and page.inner_text("#total") == "—"
    assert page.input_value("#fallback") == ""
    page.click("#reset")
    assert page.is_enabled("#copy")
    page.select_option("#currency", "USD")
    assert page.is_disabled("#rate") and not page.inner_text("#converted")
    page.fill("#people", "999")
    page.fill("#price", "99999999.99")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")


def itinerary(page):
    page.click("#fresh")
    assert page.is_disabled("#print") and page.is_hidden("#mark")
    page.fill("#service", "Family Day")
    page.fill("#date", "2027-01-13")
    page.fill("#people", "2")
    page.fill("#price", "80")
    page.fill("#children", "1")
    assert page.is_disabled("#copy")
    page.fill("#childPrice", "40")
    page.fill("#fee", "5")
    page.fill("#childFee", "2")
    page.fill("#discount", "10")
    page.fill("#commission", "8")
    page.fill("#cost", "140")
    assert "192" in page.inner_text("#total")
    page.click("#add")
    assert page.is_disabled("#print")
    page.fill("#service-2", "Second Tour")
    page.fill("#price-2", "39")
    page.fill("#cost-2", "9888")
    assert page.is_enabled("#print") and "231" in page.inner_text("#total")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.evaluate("window.copied = ''")
    page.click("#copy")
    page.wait_for_function("window.copied || !document.querySelector('#fallback').hidden")
    msg = page.evaluate("window.copied || document.querySelector('#fallback').value")
    assert all(x in msg for x in ["Family Day", "Second Tour", "2027", "231"])
    assert "9888" not in msg and "140" not in msg
    page.emulate_media(media="print")
    assert page.is_hidden(".editor") and page.is_hidden("#fallback")
    assert page.is_visible("#total") and page.locator(".item:visible").count() == 2
    page.emulate_media(media="screen")
    page.click(".remove")
    assert page.locator(".service-card").count() == 1
    assert page.inner_text("#tour") == "Second Tour"
    assert page.inner_text("#total") in ("USD 39.00", "USD 39,00")
    page.fill("#price-2", "-1")
    page.click("#error")
    assert page.evaluate("document.activeElement.id") == "price-2"


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM") or None)
    errors = []
    page = browser.new_page()
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("request", lambda req: errors.append(req.url) if req.url.startswith("http") else None)
    page.on("dialog", lambda dialog: dialog.accept())
    page.set_default_timeout(4000)
    page.add_init_script("""Object.defineProperty(navigator, 'clipboard', {
                value: {writeText: async text => {
                    if (innerWidth === 320) throw Error('denied');
                    window.copied = text;
                }}
            })""")
    for file in [ROOT / "index.html", ROOT / "dist" / "OpenTourism-AI.html"]:
        for lang, width in [("pt-BR", 390), ("es-MX", 320), ("en-US", 1280)]:
            check(page, file, lang, width)
            itinerary(page)
            print(file.name, lang, width, 'single + multi OK')
    assert not errors, errors
    browser.close()
