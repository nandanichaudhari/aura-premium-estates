import { Database, PaymentRecord } from './db';

export function simulateStripeCheckout(bookingId: string, propertyName: string, amount: number, email: string): PaymentRecord {
  const transactionId = `txn_${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  const receiptUrl = `/api/payments/receipt/${transactionId}`;

  const payment: PaymentRecord = {
    id: `pay-${Date.now()}`,
    bookingId,
    propertyName,
    amount,
    currency: 'USD',
    status: 'Succeeded',
    receiptUrl,
    email,
    date: new Date().toLocaleDateString(),
    transactionId
  };

  return payment;
}

export function calculateEMI(principal: number, annualRate: number, tenureYears: number) {
  const monthlyRate = annualRate / 12 / 100;
  const totalMonths = tenureYears * 12;
  const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
  const totalPayment = emi * totalMonths;
  const totalInterest = totalPayment - principal;

  return {
    monthlyEMI: Math.round(emi),
    totalInterest: Math.round(totalInterest),
    totalPayment: Math.round(totalPayment),
    principal
  };
}

export function calculateROI(buyPrice: number, monthlyRent: number, yearlyExpenses: number) {
  const grossYearlyIncome = monthlyRent * 12;
  const netYearlyIncome = grossYearlyIncome - yearlyExpenses;
  const roiPercentage = (netYearlyIncome / buyPrice) * 100;

  return {
    grossYearlyIncome,
    netYearlyIncome,
    roiPercentage: parseFloat(roiPercentage.toFixed(2))
  };
}

export function generateInvoiceHTML(payment: PaymentRecord): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Invoice - ${payment.transactionId}</title>
      <style>
        body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #333; margin: 40px; line-height: 1.6; }
        .invoice-box { max-width: 800px; margin: auto; padding: 30px; border: 1px solid #eee; box-shadow: 0 0 10px rgba(0, 0, 0, .15); font-size: 14px; }
        .invoice-box table { width: 100%; line-height: inherit; text-align: left; }
        .invoice-box table td { padding: 8px; vertical-align: top; }
        .invoice-box table tr.top table td { padding-bottom: 20px; }
        .invoice-box table tr.top table td.title { font-size: 45px; line-height: 45px; color: #0F2D52; font-weight: bold; }
        .invoice-box table tr.information table td { padding-bottom: 40px; }
        .invoice-box table tr.heading td { background: #0F2D52; color: #fff; font-weight: bold; padding: 10px; }
        .invoice-box table tr.details td { padding-bottom: 20px; }
        .invoice-box table tr.item td { border-bottom: 1px solid #eee; }
        .invoice-box table tr.item.last td { border-bottom: none; }
        .invoice-box table tr.total td:nth-child(2) { border-top: 2px solid #eee; font-weight: bold; font-size: 16px; }
        .footer { text-align: center; margin-top: 40px; font-size: 12px; color: #777; border-t: 1px solid #eee; padding-top: 20px; }
      </style>
    </head>
    <body>
      <div class="invoice-box">
        <table cellpadding="0" cellspacing="0">
          <tr class="top">
            <td colspan="2">
              <table>
                <tr>
                  <td class="title">ELYSIAN ESTATES</td>
                  <td style="text-align: right;">
                    Invoice #: ${payment.transactionId}<br>
                    Created: ${payment.date}<br>
                    Due: Upon Receipt
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr class="information">
            <td colspan="2">
              <table>
                <tr>
                  <td>
                    Elysian Estates Realty Corp.<br>
                    90210 Wilshire Blvd, Suite 400<br>
                    Beverly Hills, CA, USA
                  </td>
                  <td style="text-align: right;">
                    Customer Email:<br>
                    ${payment.email}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr class="heading">
            <td>Payment Method</td>
            <td style="text-align: right;">Transaction ID</td>
          </tr>
          <tr class="details">
            <td>Stripe Secured Credit/Debit Card</td>
            <td style="text-align: right;">${payment.transactionId}</td>
          </tr>
          <tr class="heading">
            <td>Description</td>
            <td style="text-align: right;">Price</td>
          </tr>
          <tr class="item last">
            <td>Booking Deposit Reservation Token for property <strong>"${payment.propertyName}"</strong></td>
            <td style="text-align: right;">$${payment.amount.toLocaleString()}</td>
          </tr>
          <tr class="total">
            <td></td>
            <td style="text-align: right;">Total Paid: $${payment.amount.toLocaleString()} USD</td>
          </tr>
        </table>
        <div class="footer">
          Thank you for trusting Elysian Estates. If you have any inquiries, please contact concierge@elysianestates.com
          <br><br>
          <em>Authorized Signature • Elysian Estates Audit Node</em>
        </div>
      </div>
    </body>
    </html>
  `;
}

export function generateBrochureHTML(property: any): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Property Brochure - ${property.name}</title>
      <style>
        body { font-family: 'Georgia', serif; color: #2D3748; margin: 40px; line-height: 1.8; }
        .brochure-container { max-width: 900px; margin: auto; border: 12px double #D4AF37; padding: 40px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
        .header { text-align: center; border-bottom: 2px solid #0F2D52; padding-bottom: 30px; margin-bottom: 30px; }
        .header h1 { font-family: 'Georgia', serif; color: #0F2D52; font-size: 38px; margin: 0 0 10px; font-weight: normal; letter-spacing: 0.05em; }
        .header .subtitle { font-size: 13px; text-transform: uppercase; letter-spacing: 0.3em; color: #D4AF37; font-weight: bold; }
        .hero-img { width: 100%; height: 350px; object-fit: cover; border-radius: 8px; margin-bottom: 30px; box-shadow: 0 8px 16px rgba(0,0,0,0.1); }
        .details-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 40px; margin-bottom: 30px; }
        .description h2 { font-family: 'Georgia', serif; color: #0F2D52; border-bottom: 1px solid #E2E8F0; padding-bottom: 8px; }
        .specs { background: #F7FAFC; border: 1px solid #EDF2F7; padding: 25px; border-radius: 8px; }
        .specs h3 { margin-top: 0; color: #0F2D52; border-bottom: 1px solid #E2E8F0; padding-bottom: 8px; }
        .spec-item { display: flex; justify-between: space-between; margin-bottom: 12px; font-size: 14px; border-bottom: 1px dashed #E2E8F0; padding-bottom: 6px; }
        .spec-label { font-weight: bold; color: #4A5568; }
        .spec-value { font-family: 'Courier New', monospace; font-weight: bold; color: #0F2D52; }
        .amenities-section { margin-top: 30px; }
        .amenities-section h3 { color: #0F2D52; border-bottom: 1px solid #E2E8F0; padding-bottom: 8px; }
        .amenities-list { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; font-size: 13px; font-weight: bold; color: #4A5568; }
        .footer { text-align: center; border-top: 1px solid #E2E8F0; padding-top: 30px; margin-top: 50px; font-size: 12px; color: #718096; }
      </style>
    </head>
    <body>
      <div class="brochure-container">
        <div class="header">
          <h1>${property.name.toUpperCase()}</h1>
          <div class="subtitle">Elysian Estates Elite Portfolio</div>
        </div>
        
        <img class="hero-img" src="${property.image}" alt="${property.name}" />
        
        <div class="details-grid">
          <div class="description">
            <h2>Architectural Concept</h2>
            <p>${property.description}</p>
          </div>
          
          <div class="specs">
            <h3>Investment Profile</h3>
            <div class="spec-item">
              <span class="spec-label">Listing Price</span>
              <span class="spec-value">$${property.price.toLocaleString()}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Built Area</span>
              <span class="spec-value">${property.area}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Bedrooms</span>
              <span class="spec-value">${property.bedrooms}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Bathrooms</span>
              <span class="spec-value">${property.bathrooms}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Garage Bays</span>
              <span class="spec-value">${property.parking}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Status</span>
              <span class="spec-value" style="color: #D4AF37;">${property.status}</span>
            </div>
          </div>
        </div>
        
        <div class="amenities-section">
          <h3>Signature Premium Amenities</h3>
          <div class="amenities-list">
            ${property.amenities.map((a: string) => `<div>✦ ${a}</div>`).join('')}
          </div>
        </div>
        
        <div class="footer">
          Exclusive Listing Managed by Elysian Estates Realty Corp.<br>
          For private showings and title clearance disclosures, please contact: concierge@elysianestates.com
          <br><br>
          <em>© 2026 Elysian Estates Premium Realty. RERA Registered and Insured.</em>
        </div>
      </div>
    </body>
    </html>
  `;
}
