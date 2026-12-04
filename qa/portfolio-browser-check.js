const { chromium } = require('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright');
const fs = require('node:fs');

const root = 'file:///C:/SourceTree_Repo/About%20Me/';
const widths = [320, 390, 768, 1024, 1440];

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:/Users/User/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
  });
  const results = [];

  for (const width of widths) {
    const page = await browser.newPage({viewport: {width, height: 900}});
    const errors = [];
    page.on('pageerror', (error) => errors.push(`pageerror:${error.message}`));
    page.on('requestfailed', (request) => {
      if (request.url().startsWith('file:')) errors.push(`requestfailed:${request.url()}`);
    });
    await page.goto(`${root}index.html`, {waitUntil: 'domcontentloaded'});
    const base = await page.evaluate(() => ({
      width: innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      overflow: document.documentElement.scrollWidth > innerWidth,
      hasName: document.querySelector('h1')?.textContent.includes('Jeric Marx Natividad'),
      hasWork: document.querySelector('#work') !== null,
      sourceSets: document.querySelectorAll('img[srcset]').length,
      eagerPreview: document.querySelector('img[fetchpriority="high"]')?.getAttribute('src'),
      resumeHref: document.querySelector('a[href="media/jeric-marx-natividad-resume.pdf"]')?.getAttribute('href'),
      emailAction: document.querySelector('.contact-actions a[href^="mailto:"]')?.textContent.trim(),
      linkedInAction: document.querySelector('.contact-actions a[href*="linkedin.com"]')?.textContent.trim(),
      aboutNavHref: document.querySelector('nav a[href="#about"]')?.getAttribute('href'),
      aboutTrackerHref: document.querySelector('.side-tracker a[href="#about"]')?.getAttribute('href'),
      headingLevels: Array.from(document.querySelectorAll('h1, h2, h3')).map((heading) => Number(heading.tagName.slice(1))),
      logicalHeadingOutline: Array.from(document.querySelectorAll('h1, h2, h3')).map((heading) => Number(heading.tagName.slice(1))).every((level, index, levels) => index === 0 || level <= levels[index - 1] + 1),
      visibleLinkLabels: Array.from(document.querySelectorAll('a')).every((link) => Boolean(link.textContent.trim() || link.getAttribute('aria-label'))),
      aiPractice: (() => {
        const cards = Array.from(document.querySelectorAll('.ai-practice-grid > div'));
        return {
          count: cards.length,
          labels: cards.map((card) => card.querySelector('h3')?.textContent.trim()),
          visible: cards.every((card) => getComputedStyle(card).display !== 'none' && card.getBoundingClientRect().width > 0)
        };
      })(),
      naga: (() => {
        const heading = Array.from(document.querySelectorAll('h3')).find((item) => item.textContent.includes('NagaGo / NagaNow'));
        const card = heading?.closest('article');
        const link = card?.querySelector('a[href="#contact"]');
        return {
          present: Boolean(card),
          display: card ? getComputedStyle(card).display : null,
          opacity: card ? getComputedStyle(card).opacity : null,
          linkHref: link?.getAttribute('href'),
          linkText: link?.textContent.trim(),
          linkVisible: link ? getComputedStyle(link).display !== 'none' && link.getBoundingClientRect().width > 0 : false
        };
      })()
    }));
    let menu = null;
    if (width < 761) {
      await page.locator('.menu-toggle').click();
      const open = await page.locator('.site-header').evaluate((header) => header.classList.contains('menu-open'));
      await page.keyboard.press('Escape');
      const focus = await page.evaluate(() => document.activeElement?.className || document.activeElement?.tagName);
      menu = {open, focus};
    }
    const hashPage = await browser.newPage({viewport: {width, height: 900}});
    await hashPage.goto(`${root}index.html#work`, {waitUntil: 'load'});
    await hashPage.waitForTimeout(1000);
    const hash = await hashPage.evaluate(() => ({top: document.querySelector('#work')?.getBoundingClientRect().top, offsetTop: document.querySelector('#work')?.offsetTop, scrollY, scrollHeight: document.scrollingElement?.scrollHeight, viewportHeight: innerHeight, hash: location.hash}));
    const aboutHashPage = await browser.newPage({viewport: {width, height: 900}});
    await aboutHashPage.goto(`${root}index.html#about`, {waitUntil: 'load'});
    await aboutHashPage.waitForTimeout(500);
    const aboutHash = await aboutHashPage.evaluate(() => ({top: document.querySelector('#about')?.getBoundingClientRect().top, hash: location.hash}));
    results.push({width, ...base, menu, hash, aboutHash, errors});
    await page.screenshot({path: `qa/portfolio-${width}.png`, fullPage: false});
    await page.close();
    await hashPage.close();
    await aboutHashPage.close();
  }

  const noJs = await browser.newPage({viewport: {width: 390, height: 900}, javaScriptEnabled: false});
  await noJs.goto(`${root}index.html`, {waitUntil: 'domcontentloaded'});
  const noJsText = await noJs.locator('body').innerText();
  const noJsCheck = {
    name: noJsText.includes('Jeric Marx Natividad'),
    work: noJsText.includes('Visit Camsur'),
    contact: noJsText.includes('Email me')
  };
  await noJs.close();

  const reduced = await browser.newPage({viewport: {width: 390, height: 900}});
  await reduced.emulateMedia({reducedMotion: 'reduce'});
  await reduced.goto(`${root}index.html`, {waitUntil: 'domcontentloaded'});
  const reducedCheck = await reduced.evaluate(() => ({
    name: document.querySelector('#typed-name')?.textContent,
    revealOpacity: getComputedStyle(document.querySelector('.reveal-on-scroll')).opacity
  }));
  await reduced.close();

  const caseStudyCheck = [];
  for (const width of [390, 1440]) {
    const casePage = await browser.newPage({viewport: {width, height: 900}});
    await casePage.goto(`${root}case-studies.html#visit-camsur`, {waitUntil: 'load'});
    await casePage.waitForTimeout(500);
    const videoLoad = await casePage.locator('#visit-camsur-demo video').evaluate((video) => new Promise((resolve) => {
      const report = () => resolve({readyState: video.readyState, duration: Number.isFinite(video.duration) ? video.duration : null});
      if (video.readyState >= 1) return report();
      video.addEventListener('loadedmetadata', report, {once: true});
      video.load();
      window.setTimeout(report, 5000);
    }));
    caseStudyCheck.push({width, videoLoad, ...(await casePage.evaluate(() => ({
      title: document.querySelector('h1')?.textContent.trim(),
      hash: location.hash,
      visitTop: document.querySelector('#visit-camsur')?.getBoundingClientRect().top,
      videoSource: document.querySelector('#visit-camsur-demo video source')?.getAttribute('src'),
      videoPresent: document.querySelector('#visit-camsur-demo video') !== null,
      getInTouchHref: document.querySelector('#visit-camsur .case-links a[href="index.html#contact"]')?.getAttribute('href'),
      logicalHeadingOutline: Array.from(document.querySelectorAll('h1, h2, h3')).map((heading) => Number(heading.tagName.slice(1))).every((level, index, levels) => index === 0 || level <= levels[index - 1] + 1),
      visibleLinkLabels: Array.from(document.querySelectorAll('a')).every((link) => Boolean(link.textContent.trim() || link.getAttribute('aria-label'))),
      fullSizeLinks: document.querySelectorAll('a').length
    })))});
    if (width === 390) await casePage.screenshot({path: 'qa/case-studies-390.png', fullPage: false});
    await casePage.close();
  }

  await browser.close();

  fs.writeFileSync('qa/portfolio-browser-results.json', JSON.stringify({results, noJsCheck, reducedCheck, caseStudyCheck}, null, 2));
  console.log(JSON.stringify({results, noJsCheck, reducedCheck, caseStudyCheck}, null, 2));
})();
