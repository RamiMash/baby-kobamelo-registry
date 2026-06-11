const { getStore } = require("@netlify/blobs");

function clean(value) {
  return String(value || "").trim();
}

exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Method not allowed." })
    };
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const giftId = clean(body.giftId);
    const giftName = clean(body.giftName);
    const guestName = clean(body.guestName);
    const note = clean(body.note);

    if (!giftId || !giftName || !guestName) {
      return {
        statusCode: 400,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ error: "Gift and guest name are required." })
      };
    }

    const store = getStore("baby-kobamelo-registry");
    const reservations = (await store.get("reservations", { type: "json" })) || {};

    if (reservations[giftId]) {
      return {
        statusCode: 409,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          error: "This gift is already reserved.",
          reservation: reservations[giftId]
        })
      };
    }

    const reservation = {
      giftId,
      giftName,
      guestName,
      note,
      reservedAt: new Date().toISOString()
    };

    reservations[giftId] = reservation;
    await store.setJSON("reservations", reservations);

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      },
      body: JSON.stringify({ success: true, reservation })
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Could not save reservation." })
    };
  }
};
