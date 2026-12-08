import { expect, test, type Locator, type Page } from '@playwright/test';

// On touch screens every control takes a tap anywhere in a 44 x 44 square around its centre,
// even where it is drawn smaller (DESIGN.md, Responsive behavior). Desktop draws them the same.
const TARGET = 44;

test.beforeEach(({ hasTouch }) => {
	test.skip(!hasTouch, 'The 44 px rule is for touch screens only');
});

// Taps at the edges of the 44 px square must land on the control itself. Edges, not corners,
// since a rounded control's corners never take a tap
async function expectTapTarget(page: Page, control: Locator, name: string) {
	const missed = await control.evaluate((el, target) => {
		// Near the bottom of the screen, so the film pinned at the top cannot cover it
		el.scrollIntoView({ block: 'end' });
		window.scrollBy(0, 40);
		const box = el.getBoundingClientRect();
		const cx = box.left + box.width / 2;
		const cy = box.top + box.height / 2;
		const reach = target / 2 - 0.5;
		const points = [
			[cx, cy],
			[cx - reach, cy],
			[cx + reach, cy],
			[cx, cy - reach],
			[cx, cy + reach],
		];
		return points.flatMap(([x, y]) => {
			const hit = document.elementFromPoint(x, y);
			if (hit && (hit === el || el.contains(hit))) return [];
			return [`(${Math.round(x)}, ${Math.round(y)}) hits ${hit?.outerHTML.slice(0, 60)}`];
		});
	}, TARGET);
	expect(missed, `${name}: edges of its 44 px square that miss it`).toEqual([]);
}

async function expectAll(page: Page, controls: Locator, name: string) {
	const count = await controls.count();
	expect(count, name).toBeGreaterThan(0);
	for (let i = 0; i < count; i++) {
		await expectTapTarget(page, controls.nth(i), `${name} ${i + 1}`);
	}
}

test('booth controls take a 44 px tap', async ({ page }) => {
	await page.goto('/');
	await expectAll(page, page.locator('.swatch'), 'gel swatch');
	await expectAll(page, page.locator('#pane-projector .button.small'), 'small button');
	await expectAll(page, page.locator('#pane-projector input[type="range"]'), 'slider');
	await expectAll(page, page.locator('#transport input[type="range"]'), 'scrub slider');
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
		page.viewportSize()!.width,
	);
});

test('share links take a 44 px tap', async ({ page }) => {
	await page.goto('/about');
	await expectAll(page, page.locator('.share a, .share .link-button'), 'share link');
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
		page.viewportSize()!.width,
	);
});
