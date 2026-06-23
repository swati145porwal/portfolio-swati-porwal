import { chromium } from 'playwright';
import { mkdir } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, '../images');

async function shot(page, name, opts = {}) {
  const file = path.join(outDir, name);
  if (opts.selector) {
    await page.locator(opts.selector).screenshot({ path: file });
  } else if (opts.fullPage) {
    await page.screenshot({ path: file, fullPage: true });
  } else {
    await page.screenshot({ path: file });
  }
  console.log('saved', name);
}

async function captureTaskQuest(browser) {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
  });
  const page = await ctx.newPage();

  await page.goto('https://task-quest-tracker.netlify.app/guest', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await shot(page, 'tq-slide-01-guest.png');

  await page.getByRole('button', { name: /continue to guest mode/i }).click();
  await page.waitForTimeout(3500);

  const routes = [
    ['tq-slide-02-tasks.png', '/'],
    ['tq-slide-03-rewards.png', '/rewards'],
    ['tq-slide-04-stats.png', '/stats'],
  ];

  for (const [file, route] of routes) {
    await page.goto(`https://task-quest-tracker.netlify.app${route}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(3500);
    const onAuth = await page.getByText('TaskHabit').isVisible().catch(() => false);
    if (!onAuth) await shot(page, file);
  }

  await ctx.close();
}

async function captureFridgeChef(browser) {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
  });
  const page = await ctx.newPage();
  await page.goto('https://fridge-chef-india.vercel.app/', { waitUntil: 'networkidle' });

  // Click through onboarding (up to 6 steps)
  for (let i = 0; i < 6; i++) {
    const btn = page.getByRole('button', { name: /let'?s go|continue|next|skip|finish|start|done/i }).first();
    if (!(await btn.isVisible({ timeout: 1500 }).catch(() => false))) break;
    await btn.click();
    await page.waitForTimeout(1200);
  }

  await shot(page, 'fc-slide-01-app.png');

  const navLabels = ['Home', 'Cook', 'Grocery', 'Plan', 'Profile'];
  for (const label of navLabels) {
    const btn = page.getByRole('button', { name: new RegExp(`^${label}$`, 'i') }).first();
    if (await btn.isVisible({ timeout: 2000 }).catch(() => false)) {
      await btn.click();
      await page.waitForTimeout(1800);
      await shot(page, `fc-slide-${label.toLowerCase()}.png`);
    }
  }

  await page.goto('https://fridge-chef-india.vercel.app/portfolio-mock.html', { waitUntil: 'networkidle' });
  await page.setViewportSize({ width: 1200, height: 675 });
  await page.waitForTimeout(800);
  await shot(page, 'fc-slide-mock-wide.png', { selector: '.phone' });

  await ctx.close();
}

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
try {
  await captureTaskQuest(browser);
  await captureFridgeChef(browser);
} finally {
  await browser.close();
}
