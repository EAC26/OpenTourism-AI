"""Run after node build.js with Playwright and Chromium. Uses isolated synthetic data."""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent


def exercise(b, file, language, width):
    context = b.new_context(viewport={"width": width, "height": 860})
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("dialog", lambda d: d.accept())
    page.on("request", lambda r: errors.append(r.url) if r.url.startswith("http") else None)
    page.set_default_timeout(4000)
    page.add_init_script("""window.print = () => {window.startPrint = true};
        Object.defineProperty(navigator, 'clipboard', {value:{
        writeText: async message => {window.copied = message}}});""")
    page.goto(file.as_uri())
    page.select_option("#lang", language)
    assert page.is_hidden("#sale")
    page.fill("#floor", "20")
    page.fill("#cap", "20")
    page.click("#simulate")
    decimal = "," if language == "pt-BR" else "."
    assert f"19{decimal}44%" in page.inner_text("#scenario")
    assert f"208{decimal}34" in page.inner_text("#scenario")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    assert "231" in page.inner_text("#total")
    page.click("#copy")
    assert "208" not in page.evaluate("window.copied")
    page.emulate_media(media="print")
    assert not page.is_visible("#scenario")
    page.emulate_media(media="screen")
    page.fill("#cap", "0")
    assert page.is_hidden("#useOffer") and page.is_disabled("#copy")
    assert page.is_disabled("#print") and page.inner_text("#error")
    page.click("#simulate")
    page.click("#useOffer")
    assert page.input_value("#discount") == "0"
    assert page.is_enabled("#copy") and "255" in page.inner_text("#total")
    page.fill("#cap", "20")
    page.click("#simulate")
    page.click("#useOffer")
    assert f"208{decimal}34" in page.inner_text("#total")
    page.fill("#cost", "1000")
    page.click("#simulate")
    assert page.is_hidden("#useOffer") and page.inner_text("#scenario")
    page.click("#fresh")
    assert page.input_value("#cap") == ""
    page.fill("#cap", "12.75")
    page.click(".ask summary")
    page.fill("#request", "PRIVATE-INQUIRY")
    for field, val in {
        "service": "Lagoon", "people": "2", "price": "125", "cost": "111.55",
        "alias": "Group Z23", "follow": "2021-08-15", "paid": "50,25", "time": "10:15"
    }.items():
        page.fill("#" + field, val)
    page.fill("#seller", "ag-77")
    page.fill("#floor","60")
    assert page.locator("#gap.negative").count()==1
    page.select_option("#stage", "confirmed")
    page.click("#save")
    assert page.is_hidden("#voucher") and page.inner_text("#saleMessage")
    page.fill("#date", "2027-02-27")
    page.click("#save")
    assert page.is_hidden("#voucher")
    page.fill("#reference", "REF239")
    page.click("#save")
    assert page.is_visible("#voucher"), page.inner_text("#saleMessage")
    page.click("#copy")
    copied = page.evaluate("window.copied")
    assert "AG-77" not in copied.upper() and "12.75" not in copied
    assert "Lagoon" in copied and "250" in copied and "voucher" in copied.lower()
    assert not any(s in copied for s in ("REF239", "Z23", "PRIVATE", "111", "10:15"))
    page.emulate_media(media="print")
    assert not page.is_visible("#sale") and not page.is_visible("#desk")
    assert "REF239" not in page.inner_text("body")
    page.emulate_media(media="screen")
    page.click("#voucher")
    assert page.evaluate("window.startPrint")
    page.emulate_media(media="print")
    slip = page.inner_text("body")
    assert all(s in slip for s in ("REF239", "Lagoon", "10:15", "2027")), slip
    assert not any(s in slip for s in ("USD", "111", "Z23", "PRIVATE"))
    page.emulate_media(media="screen")
    page.evaluate("window.dispatchEvent(new Event('afterprint'))")
    page.fill("#price", "110")
    assert page.is_hidden("#voucher")
    assert "voucher" not in page.inner_text("[data-t=terms]").lower()
    page.reload()
    page.select_option("#lang", language)
    page.click("#deskTab")
    assert page.locator(".record").count() == 1
    assert page.inner_text("#dueCount") == "1"
    page.click("#team summary")
    assert "AG-77" in page.inner_text("#scores")
    page.fill("#search","ag-77")
    assert page.locator(".record").count()==1
    assert "199" in page.inner_text("#metrics")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.click(".draftMessage")
    page.click(".copyContact")
    assert page.evaluate("window.copied") == page.input_value(".contact textarea")
    assert not any(s in page.evaluate("window.copied") for s in ("Z23", "REF239", "250", "111"))
    page.fill("#search", "not found")
    assert page.locator(".record").count() == 0
    page.fill("#search", "z23")
    page.select_option("#filter", "due")
    assert page.locator(".record").count() == 1
    with page.expect_download() as info:
        page.click("#exportData")
    backup = info.value.path().read_bytes()
    assert b"PRIVATE" not in backup and len(json.loads(backup)["records"]) == 1
    page.click(".view")
    assert page.input_value("#cap") == "12.75"
    assert page.input_value("#seller")=="AG-77" and page.input_value("#floor")=="60"
    assert page.input_value("#price") == "125" and page.input_value("#time") == "10:15"
    page.fill("#paid", "250.01")
    page.click("#save")
    assert page.is_hidden("#voucher")
    page.fill("#paid", "100")
    page.click("#save")
    assert page.locator(".event").count() == 2
    page.select_option("#stage", "cancelled")
    page.click("#save")
    assert page.is_hidden("#voucher")
    page.click("#deskTab")
    assert "100" in page.inner_text("#refund") and page.is_hidden("#dueCount")
    page.select_option("#filter", "all")
    assert not page.locator(".draftMessage").count()
    page.click(".erase")
    assert page.locator(".record").count() == 0
    for payload in [backup, backup, b'{"broken":true}']:
        page.set_input_files("#restoreFile", {"name": "test.json", "mimeType": "application/json", "buffer": payload})
        page.wait_for_function("document.querySelector('#restoreFile').files.length === 0")
        assert page.locator(".record").count() == 1
    assert page.is_hidden("#refund")
    if os.getenv("QA_DIR"):
        page.screenshot(path=str(Path(os.environ["QA_DIR"]) / f"sales-{width}.png"), full_page=True)
    page.click(".view")
    assert page.input_value("#cap") == "12.75"
    assert page.input_value("#seller")=="AG-77" and page.input_value("#floor")=="60"
    assert page.input_value("#paid") == "50,25" and page.is_visible("#voucher")
    assert not errors, errors
    context.close()


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM") or None)
        for file in [ROOT / "index.html", ROOT / "dist" / "OpenTourism-AI.html"]:
            for lang, width in [("pt-BR", 390), ("es-MX", 320), ("en-US", 1280)]:
                exercise(browser, file, lang, width)
                print(file.name, lang, width, "sales OK")
        browser.close()
