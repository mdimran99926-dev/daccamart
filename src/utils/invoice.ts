import { formatBDT } from '../data/products';
import { OrderRecord } from '../types/store';

export function downloadOrderCashMemo(order: OrderRecord) {
  const dateFormatted = new Date(order.createdAt).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const rowsHtml = order.items
    .map(
      (item) => `
      <tr>
        <td style="padding:10px 8px;border-bottom:1px solid #e5e5e2;">
          <strong>${item.name}</strong><br/>
          <span style="color:#52524e;font-size:12px;">Size: ${item.size} · Color: ${item.color}</span>
        </td>
        <td style="padding:10px 8px;border-bottom:1px solid #e5e5e2;text-align:center;">${item.quantity}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #e5e5e2;text-align:right;">${formatBDT(item.price)}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #e5e5e2;text-align:right;font-weight:600;">${formatBDT(item.price * item.quantity)}</td>
      </tr>`
    )
    .join('');

  const htmlContent = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>DaccaMart Cash Memo - ${order.orderId}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #141413; margin: 32px auto; max-width: 720px; padding: 0 20px; }
    .header { display: flex; justify-content: space-between; border-bottom: 2px solid #141413; padding-bottom: 16px; margin-bottom: 20px; }
    .brand { font-size: 22px; font-weight: 700; }
    .meta { font-size: 13px; color: #52524e; line-height: 1.5; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; background: #f8f9fa; padding: 14px; border: 1px solid #e5e5e2; border-radius: 8px; margin-bottom: 20px; font-size: 13px; }
    table { width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px; }
    th { text-align: left; padding: 8px; border-bottom: 1px solid #141413; font-size: 12px; text-transform: uppercase; color: #52524e; }
    .totals { max-width: 280px; margin-left: auto; font-size: 14px; }
    .totals-row { display: flex; justify-content: space-between; padding: 5px 0; }
    .totals-grand { border-top: 2px solid #141413; margin-top: 6px; padding-top: 8px; font-weight: 700; font-size: 16px; }
    .footer { margin-top: 32px; border-top: 1px solid #e5e5e2; padding-top: 12px; font-size: 12px; color: #52524e; text-align: center; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">DaccaMart Apparel</div>
      <div class="meta">House 30, Ulon Road, Rampura, Dhaka-1219<br/>Hotline: +880 1970-085954 · support@daccamart.com</div>
    </div>
    <div style="text-align:right;">
      <div style="font-size:16px;font-weight:700;">CASH MEMO / INVOICE</div>
      <div class="meta">Order ID: <strong>#${order.orderId}</strong><br/>Date: ${dateFormatted}<br/>Status: ${order.stage}</div>
    </div>
  </div>
  <div class="grid">
    <div>
      <strong>Billed &amp; Shipped To:</strong><br/>
      ${order.customerName}<br/>
      ${order.phone}<br/>
      ${order.address}${order.district ? `, ${order.district}` : ''}
    </div>
    <div>
      <strong>Payment &amp; Delivery:</strong><br/>
      Method: ${order.paymentMethod.toUpperCase()}${order.transactionId ? ` (TrxID: ${order.transactionId})` : ''}<br/>
      Zone: ${order.zone === 'inside-dhaka' ? 'Inside Dhaka Metro' : 'Outside Dhaka'}<br/>
      Estimated Arrival: ${order.estimatedDelivery}
    </div>
  </div>
  <table>
    <thead>
      <tr>
        <th>Item</th>
        <th style="text-align:center;">Qty</th>
        <th style="text-align:right;">Unit</th>
        <th style="text-align:right;">Amount</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>
  <div class="totals">
    <div class="totals-row"><span>Subtotal</span><span>${formatBDT(order.subtotal)}</span></div>
    ${order.discountAmount > 0 ? `<div class="totals-row"><span>Discount</span><span>-${formatBDT(order.discountAmount)}</span></div>` : ''}
    <div class="totals-row"><span>Delivery Fee</span><span>${order.shippingFee === 0 ? 'Free' : formatBDT(order.shippingFee)}</span></div>
    <div class="totals-row totals-grand"><span>Total ${order.paymentMethod === 'cod' ? '(COD Due)' : '(Paid)'}</span><span>${formatBDT(order.total)}</span></div>
  </div>
  <div class="footer">Thank you for shopping with DaccaMart. 3-day size exchange policy applies with original tags intact.</div>
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `DaccaMart-CashMemo-${order.orderId}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
