const { getStore } = require("@netlify/blobs");

exports.handler = async function () {
  try {
    const store = getStore("baby-kobamelo-registry");
    const reservations = (await store.get("reservations", { type: "json" })) || {};

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      },
      body: JSON.stringify({ reservations })
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Could not load reservations." })
    };
  }
};
