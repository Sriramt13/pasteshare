import assert from "node:assert/strict";

const BASE_URL = "http://localhost:5000";

const runTest = async () => {
  console.log("====================================");
  console.log("PASTESHARE CONCURRENCY TEST");
  console.log("====================================");

  // Create a paste with 3 allowed views
  const createResponse = await fetch(
    `${BASE_URL}/api/pastes`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        content: "Concurrency test paste",
        max_views: 3,
      }),
    }
  );

  assert.equal(createResponse.status, 201);

  const paste = await createResponse.json();

  console.log("Paste created:", paste.id);
  console.log("Maximum allowed views: 3");
  console.log("Sending 10 simultaneous requests...");

  // Send 10 requests simultaneously
  const requests = Array.from(
    { length: 10 },
    async (_, index) => {
      const response = await fetch(
        `${BASE_URL}/api/pastes/${paste.id}`
      );

      const data = await response.json();

      return {
        request: index + 1,
        status: response.status,
        data,
      };
    }
  );

  const results = await Promise.all(requests);

  // Display individual results
  results.forEach((result) => {
    console.log(
      `Request ${result.request}: ${result.status}`
    );
  });

  // Count successful and rejected requests
  const successful = results.filter(
    (result) => result.status === 200
  );

  const rejected = results.filter(
    (result) => result.status === 404
  );

  console.log("------------------------------------");
  console.log("Total requests:", results.length);
  console.log("Successful requests:", successful.length);
  console.log("Rejected requests:", rejected.length);

  // Verify expected results
  assert.equal(successful.length, 3);
  assert.equal(rejected.length, 7);

  const remainingViews = successful
    .map((result) => result.data.remaining_views)
    .sort((a, b) => a - b);

  assert.deepEqual(remainingViews, [0, 1, 2]);

  console.log("------------------------------------");
  console.log("CONCURRENCY TEST PASSED!");
};

runTest().catch((error) => {
  console.error("TEST FAILED:", error.message);
  process.exitCode = 1;
});