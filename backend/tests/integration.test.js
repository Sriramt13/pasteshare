import assert from "node:assert/strict";

const BASE_URL =
    process.env.TEST_BASE_URL || "https://pasteshare-chi.vercel.app";

let passed = 0;
let failed = 0;

const sleep = (ms) =>
    new Promise((resolve) => setTimeout(resolve, ms));

async function test(name, callback) {
    try {
        await callback();
        passed++;
        console.log(`[PASS] ${name}`);
    } catch (error) {
        failed++;
        console.error(`[FAIL] ${name}`);
        console.error(`       ${error.message}`);
    }
}

async function createPaste(data) {
    const response = await fetch(`${BASE_URL}/api/pastes`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    const body = await response.json();

    return { response, body };
}

async function getPaste(id) {
    return fetch(`${BASE_URL}/api/pastes/${id}`);
}

async function runTests() {
    console.log("========================================");
    console.log(" PASTESHARE INTEGRATION TEST SUITE");
    console.log("========================================");
    console.log(`Target: ${BASE_URL}\n`);

    // 1. Health check
    await test("Health check", async () => {
        const response = await fetch(
            `${BASE_URL}/api/healthz`
        );

        assert.equal(response.status, 200);
        assert.equal((await response.json()).ok, true);
    });

    // 2. Create paste
    await test("Create paste successfully", async () => {
        const { response, body } = await createPaste({
            content: "Hello PasteShare!",
        });

        assert.equal(response.status, 201);
        assert.ok(body.id);
        assert.ok(body.url);
        assert.ok(body.url.endsWith(`/p/${body.id}`));
    });

    // 3. Retrieve paste
    await test("Retrieve paste content", async () => {
        const { body } = await createPaste({
            content: "Integration test content",
        });

        const response = await getPaste(body.id);
        const data = await response.json();

        assert.equal(response.status, 200);
        assert.equal(data.content, "Integration test content");
        assert.equal(data.remaining_views, null);
        assert.equal(data.expires_at, null);
    });

    // 4. Empty content
    await test("Reject empty content", async () => {
        const { response } = await createPaste({
            content: "",
        });

        assert.equal(response.status, 400);
    });

    // 5. Whitespace content
    await test("Reject whitespace-only content", async () => {
        const { response } = await createPaste({
            content: "   ",
        });

        assert.equal(response.status, 400);
    });

    // 6. Missing content
    await test("Reject missing content", async () => {
        const { response } = await createPaste({});

        assert.equal(response.status, 400);
    });

    // 7. Invalid TTL
    await test("Reject negative TTL", async () => {
        const { response } = await createPaste({
            content: "Invalid TTL",
            ttl_seconds: -10,
        });

        assert.equal(response.status, 400);
    });

    // 8. Invalid view limit
    await test("Reject zero view limit", async () => {
        const { response } = await createPaste({
            content: "Invalid views",
            max_views: 0,
        });

        assert.equal(response.status, 400);
    });

    // 9. Decimal view limit
    await test("Reject decimal view limit", async () => {
        const { response } = await createPaste({
            content: "Decimal views",
            max_views: 1.5,
        });

        assert.equal(response.status, 400);
    });

    // 10. Nonexistent paste
    await test("Nonexistent paste returns 404", async () => {
        const response = await getPaste("invalid-paste-id");

        assert.equal(response.status, 404);
    });

    // 11. View limit
    await test("View-based expiration", async () => {
        const { body } = await createPaste({
            content: "Two views only",
            max_views: 2,
        });

        const first = await getPaste(body.id);
        assert.equal(first.status, 200);
        assert.equal((await first.json()).remaining_views, 1);

        const second = await getPaste(body.id);
        assert.equal(second.status, 200);
        assert.equal((await second.json()).remaining_views, 0);

        const third = await getPaste(body.id);
        assert.equal(third.status, 404);
    });

    // 12. Time expiration
    await test("Time-based expiration", async () => {
        const { response, body } = await createPaste({
            content: "Short-lived paste",
            ttl_seconds: 2,
        });

        assert.equal(response.status, 201);

        await sleep(3000);

        const expired = await getPaste(body.id);
        assert.equal(expired.status, 404);
    });

    // 13. Combined expiration
    await test("Combined TTL and view limit", async () => {
        const { body } = await createPaste({
            content: "Combined expiration",
            ttl_seconds: 60,
            max_views: 1,
        });

        const first = await getPaste(body.id);
        assert.equal(first.status, 200);

        const second = await getPaste(body.id);
        assert.equal(second.status, 404);
    });

    // 14. Browser page
    await test("Shared paste HTML page", async () => {
        const { body } = await createPaste({
            content: "Browser page test",
        });

        const response = await fetch(
            `${BASE_URL}/p/${body.id}`
        );

        const html = await response.text();

        assert.equal(response.status, 200);
        assert.ok(
            response.headers
                .get("content-type")
                .includes("text/html")
        );
        assert.ok(html.includes("Browser page test"));
    });

    // 15. Browser view limit
    await test("Browser view limit enforcement", async () => {
        const { body } = await createPaste({
            content: "Browser view limit",
            max_views: 1,
        });

        const first = await fetch(`${BASE_URL}/p/${body.id}`);
        assert.equal(first.status, 200);

        const second = await fetch(`${BASE_URL}/p/${body.id}`);
        assert.equal(second.status, 404);
    });

    // 16. XSS escaping
    await test("HTML escaping and XSS protection", async () => {
        const content = "<script>alert('XSS')</script>";

        const { body } = await createPaste({ content });

        const response = await fetch(
            `${BASE_URL}/p/${body.id}`
        );

        const html = await response.text();

        assert.equal(response.status, 200);
        assert.ok(html.includes("&lt;script&gt;"));
        assert.ok(!html.includes(content));
    });

    // 17. Concurrency
    await test("Concurrent view limit enforcement", async () => {
        const { body } = await createPaste({
            content: "Concurrency test",
            max_views: 3,
        });

        const responses = await Promise.all(
            Array.from({ length: 10 }, () =>
                getPaste(body.id)
            )
        );

        const successful = responses.filter(
            (response) => response.status === 200
        );

        const rejected = responses.filter(
            (response) => response.status === 404
        );

        assert.equal(successful.length, 3);
        assert.equal(rejected.length, 7);

        const results = await Promise.all(
            successful.map((response) => response.json())
        );

        const remaining = results
            .map((result) => result.remaining_views)
            .sort((a, b) => a - b);

        assert.deepEqual(remaining, [0, 1, 2]);
    });

    // 18. Cache control
    await test("Cache prevention", async () => {
        const { body } = await createPaste({
            content: "Cache test",
        });

        const response = await getPaste(body.id);

        assert.equal(
            response.headers.get("cache-control"),
            "no-store"
        );
    });

    // 19. HEAD requests
    await test("HEAD request does not consume views", async () => {
        const { body } = await createPaste({
            content: "HEAD request test",
            max_views: 1,
        });

        const head = await fetch(
            `${BASE_URL}/api/pastes/${body.id}`,
            { method: "HEAD" }
        );

        assert.equal(head.status, 405);

        const response = await getPaste(body.id);
        assert.equal(response.status, 200);
    });

    // 20. Shared API and browser view limit
    await test("API and browser share the same view limit", async () => {
        const { body } = await createPaste({
            content: "Shared view counter",
            max_views: 2,
        });

        const api = await getPaste(body.id);
        assert.equal(api.status, 200);

        const browser = await fetch(
            `${BASE_URL}/p/${body.id}`
        );

        assert.equal(browser.status, 200);

        const expired = await getPaste(body.id);
        assert.equal(expired.status, 404);
    });

    console.log("\n========================================");
    console.log(" TEST RESULTS");
    console.log("========================================");
    console.log(`Total Tests : ${passed + failed}`);
    console.log(`Passed      : ${passed}`);
    console.log(`Failed      : ${failed}`);
    console.log(
        `Success Rate: ${(
            (passed / (passed + failed)) *
            100
        ).toFixed(2)}%`
    );

    console.log(
        failed === 0
            ? "\nALL TESTS PASSED!"
            : "\nSOME TESTS FAILED!"
    );

    process.exitCode = failed > 0 ? 1 : 0;
}

runTests().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});