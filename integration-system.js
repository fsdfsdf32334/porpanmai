async function postJson(url, payload) {
  if (!url) return { skipped: true };

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  return { ok: response.ok, status: response.status };
}

function buildOrderMessage(order) {
  const itemText = order.items.map((item) => `${item.name} x ${item.quantity}`).join(", ");
  return `ออเดอร์ใหม่ ${order.id}\nลูกค้า: ${order.customer.customerName}\nโทร: ${order.customer.phone}\nสินค้า: ${itemText}\nยอดรวม: ${order.total} บาท`;
}

async function notifyOrder(order) {
  const config = window.PPANNMAI_CONFIG || {};
  const payload = {
    type: "new_order",
    message: buildOrderMessage(order),
    order
  };

  const tasks = [
    postJson(config.line?.notifyWebhookUrl, payload),
    postJson(config.googleSheets?.appsScriptWebhookUrl, payload)
  ];

  return Promise.allSettled(tasks);
}

window.IntegrationSystem = {
  notifyOrder
};
