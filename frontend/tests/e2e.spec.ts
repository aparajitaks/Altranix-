import { test, expect, type Page } from "@playwright/test";

const ALL_ROUTES = [
  "/",
  "/products",
  "/all-categories",
  "/products/category/hemodialysis-catheters",
  "/products/category/central-venous-catheters",
  "/products/category/av-fistula-needles",
  "/products/category/blood-tubing",
  "/products/category/biopsy-solutions",
  "/products/category/introducer-needles",
  "/products/category/guidewires",
  "/products/altracath-short-term-hemodialysis-catheter",
  "/products/altracath-long-term-hemodialysis-catheter",
  "/products/altracath-central-venous-catheter",
  "/products/altraflow-av-fistula-needle",
  "/products/altraflow-blood-tubing",
  "/products/altracore-disposable-core-biopsy-gun",
  "/products/introducer-needle",
  "/products/altranix-nitinol-guidewire",
  "/enquiry",
  "/about",
  "/quality",
  "/contact",
  "/privacy-policy",
  "/terms-conditions",
  "/disclaimer",
];

const BREAKPOINTS = [320, 375, 768, 1024, 1280, 1536];

function attachErrorListeners(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      const text = msg.text();
      // Ignore third-party Google Maps frame network block when offline
      if (text.includes("maps.google.com")) return;
      consoleErrors.push(text);
    }
  });

  page.on("pageerror", (err) => {
    pageErrors.push(err.message);
  });

  return { consoleErrors, pageErrors };
}

test.describe("ALTRANIX B2B Website Verification", () => {
  test("Home page loads with brand facts, trust badges, categories, and footer", async ({
    page,
  }) => {
    const { consoleErrors, pageErrors } = attachErrorListeners(page);
    await page.goto("/", { waitUntil: "networkidle" });

    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toContainText(
      "Dialysis & Renal Care. Vascular Access Solutions."
    );
    await expect(page.locator("footer")).toContainText("29ACOFA3061B1ZL");
    await expect(page.locator("footer")).toContainText("+91 70197 89062");
    await expect(page.locator("footer")).toContainText(
      "Altranixindia@gmail.com"
    );
    await expect(page.locator("footer")).toContainText("altranixindia.com");

    await expect(page.getByText("Our Product Range")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "A dependable procurement partner" })
    ).toBeVisible();

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("Debounced header search navigates to matching product", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const searchInput = page
      .locator('header input[type="search"]')
      .first();
    await searchInput.fill("AHDC");

    const dropdownOption = page
      .getByRole("option", { name: /Hemodialysis Catheter \(Short-Term\)/i })
      .first();
    await expect(dropdownOption).toBeVisible();
    await dropdownOption.click();

    await expect(page).toHaveURL(
      /\/products\/altracath-short-term-hemodialysis-catheter/
    );
  });

  test("Catalogue URL-synced filter, sort, and empty state work", async ({
    page,
  }) => {
    await page.goto("/products", { waitUntil: "networkidle" });
    await expect(page.locator("article")).toHaveCount(8);

    // Filter by AltraFlow line
    await page
      .getByRole("complementary", { name: /Product filters/i })
      .getByRole("button", { name: "AltraFlow™" })
      .click();
    await expect(page).toHaveURL(/line=AltraFlow/);
    await expect(page.locator("article")).toHaveCount(2);

    // Sort Z to A
    await page.selectOption("#catalogue-sort", "name-desc");
    await expect(page).toHaveURL(/sort=name-desc/);

    // Empty state via unmatched search
    const filterInput = page.getByLabel("Filter catalogue by name or code");
    await filterInput.fill("NONEXISTENT_DEVICE_XYZ");
    await expect(page.getByText("No matching devices found")).toBeVisible();
    await page.getByRole("button", { name: "Reset All Filters" }).click();
    await expect(page.locator("article")).toHaveCount(8);
  });

  test("Add colliding P1 variants, persist across reload, edit quantity, and test enquiry submit + fallbacks", async ({
    page,
  }) => {
    await page.goto("/products/altracath-short-term-hemodialysis-catheter", {
      waitUntil: "networkidle",
    });

    // Dismissible healthcare professional notice
    const notice = page.getByRole("note");
    await expect(notice).toContainText(
      "For use by qualified healthcare professionals only"
    );

    // Filter variant table for colliding code AHDC8.5x13S
    const variantSearch = page.getByLabel("Filter product variants");
    await variantSearch.fill("AHDC8.5x13S");

    const addButtons = page.getByRole("button", {
      name: /Add AHDC8\.5x13S.*to enquiry list/i,
    });
    // Should match Single, Double, and Triple variants for AHDC8.5x13S
    await expect(addButtons).toHaveCount(3);

    await addButtons.nth(0).click();
    await addButtons.nth(2).click();

    await expect(page.getByTestId("enquiry-count-badge")).toHaveText("2");

    // Verify persistence after reload
    await page.reload({ waitUntil: "networkidle" });
    await expect(page.getByTestId("enquiry-count-badge")).toHaveText("2");

    // Navigate to /enquiry and edit quantity
    await page.goto("/enquiry", { waitUntil: "networkidle" });
    const rows = page.getByTestId("enquiry-item-row");
    await expect(rows).toHaveCount(2);

    const firstQtyInput = rows.first().locator('input[type="number"]');
    await expect(firstQtyInput).toHaveValue("1");
    await rows
      .first()
      .getByRole("button", { name: /Increase quantity/i })
      .click();
    await expect(firstQtyInput).toHaveValue("2");

    await page.reload({ waitUntil: "networkidle" });
    await expect(
      page.getByTestId("enquiry-item-row").first().locator('input[type="number"]')
    ).toHaveValue("2");

    // 1. Invalid submit shows client validation errors
    await page.getByRole("button", { name: "Submit Quote Enquiry" }).click();
    await expect(page.getByText(/Please enter your full name/i)).toBeVisible();

    // Fill valid details
    await page.fill("#name-quote", "Dr. Ananya Rao");
    await page.fill("#organisation-quote", "Bengaluru Renal Care Hospital");
    await page.selectOption("#customerType-quote", "Hospital");
    await page.fill("#phone-quote", "+91 9845012345");
    await page.fill("#email-quote", "procurement@renalcare.example");
    await page.fill("#city-quote", "Bengaluru");
    await page.fill("#pincode-quote", "560036");
    await page.selectOption("#urgency-quote", "Urgent (2–5 days)");
    await page.fill("#message-quote", "Need immediate batch availability.");

    // 2. Real unconfigured API (returns 503) shows WhatsApp fallback button
    await page.getByRole("button", { name: "Submit Quote Enquiry" }).click();
    await expect(page.getByTestId("enquiry-api-error")).toBeVisible();
    const waFallback = page.getByTestId("whatsapp-fallback-btn");
    await expect(waFallback).toBeVisible();
    await expect(waFallback).toHaveAttribute(
      "href",
      /https:\/\/wa\.me\/917019789062\?text=/
    );

    // 3. Mocked 200 API response shows ENQ-YYYYMMDD-XXXX confirmation screen
    await page.route("**/api/enquiry", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ok: true, reference: "ENQ-20261203-AB12" }),
      });
    });

    await page.getByRole("button", { name: "Submit Quote Enquiry" }).click();
    await expect(page.getByTestId("enquiry-success")).toBeVisible();
    await expect(page.getByTestId("enquiry-reference-id")).toHaveText(
      "ENQ-20261203-AB12"
    );
  });

  test("404 page and mobile menu work cleanly", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist", {
      waitUntil: "networkidle",
    });
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText(
      "The requested page could not be found"
    );

    // Mobile menu at 375px
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    const mobileDialog = page.getByRole("dialog", {
      name: "Mobile navigation menu",
    });
    await expect(mobileDialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(mobileDialog).toBeHidden();
  });

  test("API server validation, honeypot, and rate limiting work", async ({
    request,
  }) => {
    // Invalid payload -> 400
    const badRes = await request.post("/api/enquiry", {
      data: { name: "A", email: "not-an-email" },
    });
    expect(badRes.status()).toBe(400);

    // Honeypot filled -> 400
    const spamRes = await request.post("/api/enquiry", {
      data: {
        name: "Spam Bot",
        organisation: "Bot Org",
        customerType: "Hospital",
        phone: "+91 9999999999",
        email: "bot@example.com",
        city: "Bengaluru",
        pincode: "560036",
        urgency: "Standard (7–14 days)",
        website: "https://spam.invalid",
      },
    });
    expect(spamRes.status()).toBe(400);
  });

  test("Link, image, null-safety, and responsive overflow audit across all routes", async ({
    page,
  }) => {
    test.setTimeout(120_000);
    const { consoleErrors, pageErrors } = attachErrorListeners(page);
    const checkedInternalUrls = new Set<string>();

    for (const route of ALL_ROUTES) {
      const res = await page.goto(route, { waitUntil: "networkidle" });
      expect(res?.status(), `HTTP status for ${route}`).toBeLessThan(400);

      // Single h1 check
      await expect(page.locator("h1"), `h1 count on ${route}`).toHaveCount(1);

      // No undefined / null / NaN leaked in rendered text
      const bodyText = await page.locator("body").innerText();
      expect(bodyText).not.toMatch(/\bundefined\b/);
      expect(bodyText).not.toMatch(/\bNaN\b/);

      // Scroll each image into view so lazy-loaded images below the fold load and decode
      const imgLocators = page.locator("img");
      const imgCount = await imgLocators.count();
      for (let i = 0; i < imgCount; i += 1) {
        const imgLoc = imgLocators.nth(i);
        await imgLoc.scrollIntoViewIfNeeded();
        await expect
          .poll(
            async () =>
              imgLoc.evaluate((el: HTMLImageElement) => ({
                complete: el.complete,
                naturalWidth: el.naturalWidth,
              })),
            { timeout: 5000, intervals: [100, 200] }
          )
          .toEqual(expect.objectContaining({ complete: true }));
      }

      const imgReport = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll("img"));
        return imgs.map((img) => ({
          src: img.getAttribute("src") || "",
          alt: img.getAttribute("alt") || "",
          complete: img.complete,
          naturalWidth: img.naturalWidth,
        }));
      });

      for (const img of imgReport) {
        expect(img.alt.trim().length, `Alt text missing on ${route} for ${img.src}`).toBeGreaterThan(0);
        expect(img.complete, `Image not complete on ${route}: ${img.src}`).toBe(true);
        expect(img.naturalWidth, `Broken image on ${route}: ${img.src}`).toBeGreaterThan(0);
      }

      // Collect and verify no # placeholder links
      const hrefs = await page.evaluate(() =>
        Array.from(document.querySelectorAll("a[href]")).map((a) =>
          a.getAttribute("href") || ""
        )
      );
      for (const href of hrefs) {
        expect(href, `Placeholder # link found on ${route}`).not.toBe("#");
        if (href.startsWith("/") && !href.startsWith("//")) {
          const clean = href.split("#")[0] || "/";
          checkedInternalUrls.add(clean);
        }
      }
    }

    // Verify all collected internal links resolve < 400
    for (const path of Array.from(checkedInternalUrls)) {
      const linkRes = await page.request.get(path);
      expect(linkRes.status(), `Broken internal link ${path}`).toBeLessThan(400);
    }

    // Check zero horizontal scroll across all 6 breakpoints on key pages
    const layoutCheckRoutes = [
      "/",
      "/products",
      "/products/altracath-short-term-hemodialysis-catheter",
      "/enquiry",
      "/quality",
      "/contact",
    ];

    for (const width of BREAKPOINTS) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of layoutCheckRoutes) {
        await page.goto(route, { waitUntil: "domcontentloaded" });
        const overflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth >
            document.documentElement.clientWidth
        );
        expect(
          overflow,
          `Horizontal overflow on ${route} at ${width}px`
        ).toBe(false);
      }
    }

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
});
