"""Public web page -> Markdown with Crawl4AI, using the project's own Chrome.
Run with repos/guide-skills/.venv python after dot-sourcing tools/f-drive-env.ps1:
  python tools/crawl_page.py https://example.com [out.md]
"""
import asyncio, os, sys
from pathlib import Path
from playwright.async_api import async_playwright
from crawl4ai import AsyncWebCrawler, BrowserConfig, CrawlerRunConfig, CacheMode


async def main(url, out):
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=os.environ["PLAYWRIGHT_CHROME"], headless=True)
        page = await browser.new_page()
        await page.goto(url, wait_until="load", timeout=60000)
        html = await page.content()
        await browser.close()
    # Crawl4AI's own browser launch fails on this PC, so it only cleans the HTML here.
    from crawl4ai.async_crawler_strategy import AsyncHTTPCrawlerStrategy
    async with AsyncWebCrawler(crawler_strategy=AsyncHTTPCrawlerStrategy()) as c:
        r = await c.arun("raw:" + html, config=CrawlerRunConfig(cache_mode=CacheMode.BYPASS, base_url=url, verbose=False))
    if not r.success:
        sys.exit(f"failed: {r.error_message}")
    text = f"Source: {url}\n\n{r.markdown.raw_markdown}"
    if out:
        Path(out).parent.mkdir(parents=True, exist_ok=True)
        Path(out).write_text(text, encoding="utf-8")
        print(f"wrote {out} ({len(text)} chars)")
    else:
        print(text)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    asyncio.run(main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None))
