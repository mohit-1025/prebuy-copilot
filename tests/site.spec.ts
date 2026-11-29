import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function expectNoHorizontalOverflow(page: import("@playwright/test").Page) {
  const dimensions = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth + 1);
}

async function expectNoAccessibilityViolations(page: import("@playwright/test").Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(results.violations).toEqual([]);
}

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("supports skip navigation", async ({ page }) => {
  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await skipLink.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
  await expect(page).toHaveURL(/#main-content$/);
});

test("exposes social preview metadata and a branded share image", async ({ page }) => {
  const imageUrl = await page.locator('meta[property="og:image"]').getAttribute("content");
  expect(imageUrl).toBeTruthy();
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary_large_image",
  );

  const response = await page.request.get(new URL(imageUrl!, page.url()).toString());
  expect(response.ok()).toBeTruthy();
  expect(response.headers()["content-type"]).toContain("image/png");
});

test("renders the full hackathon story without overflow", async ({ page }) => {
  await expect(page).toHaveTitle("PreBuy Copilot — Smarter inventory buys");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Buy the right inventory. At the right time. Within budget.",
    }),
  ).toBeVisible();
  await expect(page.locator("main > section")).toHaveCount(7);
  await expect(page.getByRole("heading", { name: "Buying inventory is a bet. We make it a smart one." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Five steps. One smarter buying decision." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "One dashboard. A ranked buy list in rupees." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Built to be tested, not just demoed." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "A few things worth knowing." })).toBeVisible();
  await expect(page.getByText("Thank you — Team Infinix")).toBeVisible();
  await expectNoHorizontalOverflow(page);
});

test("dashboard matches reference scores and scenario controls reshape the plan", async ({ page }) => {
  const budget = page.getByRole("slider", { name: "Budget in lakh rupees" });
  const risk = page.getByRole("slider", { name: "Risk appetite" });
  const recommendations = page.getByRole("list", { name: "Ranked market recommendations" });
  const referenceScores = {
    goa: "0.42",
    dubai: "0.35",
    bali: "0.28",
    jaipur: "0.21",
    phuket: "0.14",
  };

  for (const [market, score] of Object.entries(referenceScores)) {
    await expect(page.getByTestId(`score-${market}`)).toHaveText(score);
  }
  await expect(recommendations.locator("li").first()).toHaveAttribute("data-testid", "buy-goa");

  await budget.focus();
  await page.keyboard.press("End");
  await expect(budget).toHaveValue("20");
  await expect(page.getByText("₹20.0L allocated")).toBeVisible();

  const balancedAllocation = await page.getByTestId("allocation-goa").textContent();
  await risk.focus();
  await page.keyboard.press("Home");
  await expect(risk).toHaveValue("0");
  await expect(page.getByText("Conservative", { exact: true })).toBeVisible();
  await expect(page.getByTestId("score-goa")).not.toHaveText("0.42");
  await expect(page.getByTestId("allocation-goa")).not.toHaveText(balancedAllocation ?? "");

  await page.getByRole("combobox", { name: "Focus market" }).click();
  await page.getByRole("option", { name: "Dubai, Jan" }).click();
  await expect(page.getByRole("heading", { name: "Dubai inventory, January" })).toBeVisible();
  await expect(recommendations.locator("li").first()).toHaveAttribute("data-testid", "buy-dubai");

  await page.getByRole("tab", { name: "Demand range" }).click();
  await expect(page.getByRole("img", { name: "Dubai P10, P50 and P90 demand forecast" })).toBeVisible();
  await expect(page.getByText("P50 expected", { exact: true })).toBeVisible();

  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(budget).toHaveValue("12");
  await expect(risk).toHaveValue("55");
  await expect(page.getByRole("heading", { name: "Goa inventory, December" })).toBeVisible();
  await page.getByRole("tab", { name: "Ranked buy list" }).click();
  for (const [market, score] of Object.entries(referenceScores)) {
    await expect(page.getByTestId(`score-${market}`)).toHaveText(score);
  }
  await expect(recommendations.locator("li").first()).toHaveAttribute("data-testid", "buy-goa");
});

test("product tour and FAQ interactions work", async ({ page }) => {
  await page.getByRole("button", { name: "Product tour", exact: true }).first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("heading", { name: "Start with the signals that matter." })).toBeVisible();
  await dialog.getByRole("button", { name: "Next" }).click();
  await expect(dialog.getByRole("heading", { name: "See the range, not just a point." })).toBeVisible();
  await dialog.getByRole("button", { name: "Next" }).click();
  await expect(dialog.getByRole("heading", { name: "Turn demand into a ranked buy list." })).toBeVisible();
  await dialog.getByRole("button", { name: "Try the dashboard" }).click();
  await expect(dialog).not.toBeVisible();
  await expect(page).toHaveURL(/#dashboard$/);
  await expect(
    page.getByRole("heading", { level: 2, name: "One dashboard. A ranked buy list in rupees." }),
  ).toBeFocused();

  const question = page.getByRole("button", { name: "What data does the model need?" });
  await question.click();
  await expect(question).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText(/bookings, searches, events, weather and inventory availability/i)).toBeVisible();
});

test("mobile navigation is keyboard-safe and reaches the dashboard", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-chrome", "Mobile-only navigation check");
  await page.setViewportSize({ width: 390, height: 844 });
  const mobileNavigation = page.getByRole("navigation", { name: "Mobile navigation" });
  const menuButton = page.getByRole("button", { name: "Open menu" });

  await expectNoHorizontalOverflow(page);
  await expect(menuButton).toBeVisible();
  await expect(mobileNavigation).toHaveCount(0);
  await menuButton.click();
  await expect(mobileNavigation).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(mobileNavigation).toHaveCount(0);
  await expect(menuButton).toBeFocused();

  await menuButton.click();
  await mobileNavigation.getByRole("link", { name: "Dashboard" }).click();
  await expect(page).toHaveURL(/#dashboard$/);
  await expect(page.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
  await expect(mobileNavigation).toHaveCount(0);
  await page.screenshot({ path: testInfo.outputPath("mobile-dashboard.png"), fullPage: true });
});

test("fits a 320px narrow viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await expectNoHorizontalOverflow(page);
  await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await page.keyboard.press("Escape");

  await page.getByRole("tab", { name: "Demand range" }).click();
  const chartRegion = page.getByRole("region", { name: "Seven-day demand forecast chart" });
  await expect(chartRegion).toBeVisible();
  const chartDimensions = await chartRegion.evaluate((element) => ({
    scrollWidth: element.scrollWidth,
    clientWidth: element.clientWidth,
  }));
  expect(chartDimensions.scrollWidth).toBeGreaterThan(chartDimensions.clientWidth);
  await expectNoHorizontalOverflow(page);
});

test("has no serious or critical accessibility violations", async ({ page }) => {
  await expectNoAccessibilityViolations(page);

  await page.getByRole("tab", { name: "Demand range" }).click();
  await expectNoAccessibilityViolations(page);

  await page.getByRole("button", { name: "Product tour", exact: true }).first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expectNoAccessibilityViolations(page);
});

test("has no runtime errors or failed requests", async ({ page }) => {
  const errors: string[] = [];
  const failedRequests: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400) failedRequests.push(`${response.status()} ${response.url()}`);
  });
  await page.reload();
  await page.getByRole("link", { name: "See it in action" }).click();
  await page.getByRole("tab", { name: "Demand range" }).click();
  await expect(page.getByText("P50 expected", { exact: true })).toBeVisible();
  expect(errors).toEqual([]);
  expect(failedRequests).toEqual([]);
});
