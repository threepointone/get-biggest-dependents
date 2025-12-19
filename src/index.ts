#!/usr/bin/env bun

import { chromium } from "playwright";

// Bun provides process globally
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
};

interface PackageInfo {
  name: string;
  downloads: number;
  dependencyType: "dependency" | "peerDependency" | "devDependency";
  version?: string;
  description?: string;
}

interface FailedPackageInfo {
  name: string;
  reason: string;
}

interface NpmPackageMetadata {
  name: string;
  version: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  description?: string;
}

interface NpmDownloadStats {
  downloads: Array<{
    downloads: number;
  }>;
}

async function fetchDependents(packageName: string): Promise<string[]> {
  const dependents: Set<string> = new Set();
  let offset = 0;
  const pageSize = 36;
  let hasMore = true;

  console.log(`Fetching dependents of "${packageName}" from npmjs.com...\n`);
  console.log("Launching headless browser...");

  // Launch browser with stealth settings
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    timezoneId: "America/New_York",
  });

  // Add stealth scripts to avoid detection
  await context.addInitScript(() => {
    // Override webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({
            state: Notification.permission,
          } as PermissionStatus)
        : originalQuery(parameters);
  });

  const page = await context.newPage();

  try {
    // First, visit homepage to establish session
    console.log("Visiting npmjs.com homepage to establish session...");
    await page.goto("https://www.npmjs.com", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("Homepage loaded, waiting before fetching dependents...");
    await page.waitForTimeout(1000 + Math.random() * 1000);

    while (hasMore) {
      try {
        const url = `https://www.npmjs.com/browse/depended/${encodeURIComponent(
          packageName
        )}${offset > 0 ? `?offset=${offset}` : ""}`;
        const pageNum = Math.floor(offset / pageSize) + 1;
        console.log(`[Page ${pageNum}] Fetching page with offset ${offset}...`);

        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        console.log(
          `[Page ${pageNum}] Page loaded, extracting package names...`
        );

        // Wait for content to load
        await page.waitForTimeout(1000 + Math.random() * 1000);

        // Extract package names from the page
        const html = await page.content();

        // Extract package names from HTML
        // npmjs.com typically has links like /package/<package-name> or /package/@scope/package-name
        const packageLinkRegex = /href="\/package\/([^"?]+)(?:\?[^"]*)?"/g;
        const matches = html.matchAll(packageLinkRegex);

        let foundInPage = 0;
        for (const match of matches) {
          let pkgName = match[1];
          // Remove any trailing slashes and decode URL encoding if needed
          pkgName = pkgName.replace(/\/$/, "");
          // Filter out the target package itself and common non-package links
          if (
            pkgName &&
            pkgName !== packageName &&
            !pkgName.startsWith("?") &&
            !pkgName.includes("#") &&
            pkgName.length > 0
          ) {
            dependents.add(pkgName);
            foundInPage++;
          }
        }

        console.log(
          `[Page ${pageNum}] Found ${foundInPage} packages on this page (${dependents.size} total so far)`
        );

        // If we found fewer packages than expected, we might be at the end
        if (foundInPage === 0 || foundInPage < pageSize) {
          hasMore = false;
          console.log(
            `[Page ${pageNum}] Reached end of results (found ${foundInPage} packages, expected ${pageSize})`
          );
        } else {
          offset += pageSize;
        }

        // Random delay between 2-4 seconds to appear more human-like
        if (hasMore) {
          const delay = 2000 + Math.random() * 2000;
          console.log(
            `[Page ${pageNum}] Waiting ${Math.round(
              delay / 1000
            )}s before next page...`
          );
          await page.waitForTimeout(delay);
        }
      } catch (error) {
        console.error(
          `[Page ${
            Math.floor(offset / pageSize) + 1
          }] Error fetching page: ${error}`
        );
        // Check if it's a 404 or similar
        const currentUrl = page.url();
        if (currentUrl.includes("404") || currentUrl.includes("not-found")) {
          console.log("Received 404, stopping pagination.");
          hasMore = false;
        } else {
          // Retry after a delay
          console.log("Retrying after 3 second delay...");
          await page.waitForTimeout(3000);
        }
      }
    }
  } finally {
    console.log("Closing browser...");
    await browser.close();
  }

  console.log(`\n✓ Found ${dependents.size} total dependents from npmjs.com\n`);
  return Array.from(dependents);
}

async function fetchWithTimeout(
  url: string,
  timeoutMs: number = 30000
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timeout");
    }
    throw error;
  }
}

async function retryWithTimeout<T>(
  fn: () => Promise<T>,
  maxRetries: number = 5,
  _timeoutMs: number = 30000, // Used by fn() internally via fetchWithTimeout
  operationName: string = "operation",
  isRateLimited: (error: unknown) => boolean = () => false
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      // The fn() should already handle timeout via fetchWithTimeout
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      const is429 = isRateLimited(error);

      if (attempt < maxRetries) {
        // For 429 errors, use longer delays (exponential backoff starting at 5s)
        // For other errors, use shorter delays (exponential backoff starting at 1s)
        const baseDelay = is429 ? 5000 : 1000;
        const delay = Math.min(
          baseDelay * Math.pow(2, attempt - 1),
          is429 ? 60000 : 10000 // Max 60s for 429, 10s for others
        );

        console.log(
          `  ${
            is429 ? "Rate limited" : "Retry"
          } ${attempt}/${maxRetries} for ${operationName} after ${Math.round(
            delay / 1000
          )}s...`
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw new Error(
    `${operationName} failed after ${maxRetries} attempts: ${
      lastError?.message || "Unknown error"
    }`
  );
}

async function getPackageMetadata(
  packageName: string
): Promise<NpmPackageMetadata | null> {
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(
      packageName
    )}/latest`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          if (res.status === 404) {
            return null;
          }
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res;
      },
      5,
      30000,
      `fetch metadata for ${packageName}`
    );

    if (!response) {
      return null;
    }

    return await response.json();
  } catch (error) {
    throw error; // Re-throw to be handled by caller
  }
}

async function getDownloadStats(packageName: string): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-week/${encodeURIComponent(
      packageName
    )}`;

    const response = await retryWithTimeout(
      async () => {
        const res = await fetchWithTimeout(url, 30000);
        if (!res.ok) {
          // For 429, throw to trigger retry with longer delay
          if (res.status === 429) {
            throw new Error(`HTTP 429: Too Many Requests`);
          }
          // For other errors, return empty downloads
          console.error(
            `Failed to fetch download stats for ${packageName}: ${res.status} ${res.statusText}`
          );
          return { ok: false, json: async () => ({ downloads: [] }) };
        }
        return res;
      },
      5,
      30000,
      `fetch download stats for ${packageName}`,
      (error) => {
        // Check if error is a 429 rate limit
        return (
          error instanceof Error &&
          (error.message.includes("429") ||
            error.message.includes("Too Many Requests"))
        );
      }
    );

    const data: NpmDownloadStats = await response.json();
    // Sum up all downloads from the last week (7 days)
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  } catch (error) {
    // If retries exhausted, throw to let caller know it failed
    throw error;
  }
}

function categorizeDependent(
  metadata: NpmPackageMetadata,
  targetPackage: string
): "dependency" | "peerDependency" | "devDependency" | null {
  if (metadata.dependencies?.[targetPackage]) {
    return "dependency";
  }
  if (metadata.peerDependencies?.[targetPackage]) {
    return "peerDependency";
  }
  if (metadata.devDependencies?.[targetPackage]) {
    return "devDependency";
  }
  return null;
}

async function processDependents(
  packageNames: string[],
  targetPackage: string
): Promise<{
  production: PackageInfo[];
  dev: PackageInfo[];
  failed: FailedPackageInfo[];
}> {
  const production: PackageInfo[] = [];
  const dev: PackageInfo[] = [];
  const failed: FailedPackageInfo[] = [];

  console.log(
    `\nVerifying ${packageNames.length} packages and fetching download stats...`
  );
  console.log("This may take a while for large numbers of packages...\n");

  // Process sequentially to avoid rate limiting
  // Process one package at a time with delays between requests
  for (let i = 0; i < packageNames.length; i++) {
    const pkgName = packageNames[i];
    const packageNum = i + 1;

    // Add delay between requests to avoid rate limiting (except for first request)
    if (i > 0) {
      await new Promise((resolve) => setTimeout(resolve, 800)); // 800ms delay between packages
    }

    try {
      console.log(
        `[${packageNum}/${packageNames.length}] Processing ${pkgName}...`
      );

      let metadata: NpmPackageMetadata | null;
      try {
        metadata = await getPackageMetadata(pkgName);
      } catch (error) {
        const reason = `Failed to fetch metadata: ${
          error instanceof Error ? error.message : String(error)
        }`;
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
        );
        failed.push({ name: pkgName, reason });
        continue;
      }

      if (!metadata) {
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Package not found`
        );
        continue;
      }

      const depType = categorizeDependent(metadata, targetPackage);
      if (!depType) {
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - Not a dependent (not in dependencies)`
        );
        continue; // Not actually a dependent
      }

      console.log(
        `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - Found as ${depType}, fetching download stats...`
      );

      let downloads: number;
      try {
        downloads = await getDownloadStats(pkgName);
        // Add a small delay after fetching download stats to avoid rate limiting
        await new Promise((resolve) => setTimeout(resolve, 300));
      } catch (error) {
        const reason = `Failed to fetch download stats: ${
          error instanceof Error ? error.message : String(error)
        }`;
        console.log(
          `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
        );
        failed.push({ name: pkgName, reason });
        continue;
      }

      console.log(
        `[${packageNum}/${packageNames.length}] ✓ ${pkgName} - ${formatNumber(
          downloads
        )} downloads/week (${depType})`
      );

      const result: PackageInfo = {
        name: pkgName,
        downloads,
        dependencyType: depType,
        version: metadata.version,
        description: metadata.description,
      };

      if (result.dependencyType === "devDependency") {
        dev.push(result);
      } else {
        production.push(result);
      }
    } catch (error) {
      const reason = `Unexpected error: ${
        error instanceof Error ? error.message : String(error)
      }`;
      console.log(
        `[${packageNum}/${packageNames.length}] ✗ ${pkgName} - ${reason}`
      );
      failed.push({ name: pkgName, reason });
    }

    // Show progress every 10 packages
    if (packageNum % 10 === 0 || packageNum === packageNames.length) {
      console.log(
        `Progress: ${packageNum}/${packageNames.length} packages processed (${production.length} production, ${dev.length} dev dependents found)`
      );
    }
  }

  console.log(
    `\n✓ Finished processing all packages. Found ${production.length} production and ${dev.length} dev dependents.`
  );
  if (failed.length > 0) {
    console.log(`⚠ ${failed.length} packages failed to process.\n`);
  } else {
    console.log();
  }
  return { production, dev, failed };
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

function displayTable(packages: PackageInfo[], title: string) {
  if (packages.length === 0) {
    console.log(`\n${title}: None found\n`);
    return;
  }

  console.log(`\n${title} (${packages.length} packages):`);
  console.log("─".repeat(100));

  // Sort by downloads descending
  const sorted = [...packages].sort((a, b) => b.downloads - a.downloads);

  // Display top results in a table format
  console.log(
    "Package Name".padEnd(40) +
      "Downloads".padEnd(15) +
      "Type".padEnd(20) +
      "Version"
  );
  console.log("─".repeat(100));

  for (const pkg of sorted) {
    const name =
      pkg.name.length > 38 ? pkg.name.substring(0, 35) + "..." : pkg.name;
    const downloads = formatNumber(pkg.downloads).padEnd(15);
    const type = pkg.dependencyType.padEnd(20);
    const version = pkg.version || "N/A";

    console.log(`${name.padEnd(40)}${downloads}${type}${version}`);
  }

  console.log("─".repeat(100));
}

function displayFailedTable(failed: FailedPackageInfo[], title: string) {
  if (failed.length === 0) {
    return;
  }

  console.log(`\n${title} (${failed.length} packages):`);
  console.log("─".repeat(100));

  // Display failed packages in a table format
  console.log("Package Name".padEnd(50) + "Reason");
  console.log("─".repeat(100));

  for (const pkg of failed) {
    const name =
      pkg.name.length > 48 ? pkg.name.substring(0, 45) + "..." : pkg.name;
    const reason =
      pkg.reason.length > 48 ? pkg.reason.substring(0, 45) + "..." : pkg.reason;

    console.log(`${name.padEnd(50)}${reason}`);
  }

  console.log("─".repeat(100));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: bun run src/index.ts <package-name>");
    process.exit(1);
  }

  const targetPackage = args[0];
  console.log(`Finding dependents of "${targetPackage}"...\n`);

  try {
    // Step 1: Get list of potential dependents
    console.log("Step 1: Fetching list of dependents from npmjs.com...");
    const potentialDependents = await fetchDependents(targetPackage);

    if (potentialDependents.length === 0) {
      console.log("No packages found in search results.");
      return;
    }

    // Step 2: Verify and categorize dependents
    console.log(
      "\nStep 2: Verifying packages and fetching download statistics..."
    );
    const { production, dev, failed } = await processDependents(
      potentialDependents,
      targetPackage
    );

    // Step 3: Display results
    console.log("Step 3: Displaying results...\n");
    displayTable(
      production,
      "Production Dependents (dependencies + peerDependencies)"
    );
    displayTable(dev, "Dev Dependents (devDependencies)");

    if (failed.length > 0) {
      displayFailedTable(failed, "Failed Packages");
    }

    console.log(
      `\nTotal: ${production.length} production, ${dev.length} dev dependents`
    );
    if (failed.length > 0) {
      console.log(`Failed: ${failed.length} packages`);
    }
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
}

main();
