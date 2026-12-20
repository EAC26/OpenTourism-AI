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


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM") or None)
    errors = []
    page = browser.new_page()
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("request", lambda req: errors.append(req.url) if req.url.startswith("http") else None)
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
            print(file.name, lang, width, 'OK')
    assert not errors, errors
    browser.close()
