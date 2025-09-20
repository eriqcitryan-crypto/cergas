const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const PDFDocument = require('pdfkit');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'admin123') {
    res.json({ token: 'fake-jwt-token' });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

app.get('/api/stats', (req, res) => {
  res.json({
    tanks: { full: 12, empty: 5, transit: 3 },
    trends: {
      dates: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      warehouses: [
        { name: 'Central Depot', values: [120, 100, 80, 150] },
        { name: 'East Depot', values: [60, 70, 65, 90] }
      ]
    },
    sales: {
      regions: ['Jakarta', 'Bandung', 'Surabaya'],
      values: [20000000, 12000000, 15000000]
    },
    deliveries: [
      { id: 1, tank: 'TANK001', customer: 'PT Gasindo', status: 'Delivered' },
      { id: 2, tank: 'TANK002', customer: 'PT Energi Baru', status: 'In Transit' },
      { id: 3, tank: 'TANK003', customer: 'Retail Agent 1', status: 'Pending' }
    ]
  });
});

app.get('/api/invoice/:id', (req, res) => {
  const { id } = req.params;
  const doc = new PDFDocument();
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `inline; filename=invoice_${id}.pdf`);
  doc.pipe(res);
  doc.fontSize(20).text('CERGAS - LPG Invoice', { align: 'center' });
  doc.moveDown();
  doc.fontSize(12).text(`Invoice ID: ${id}`);
  doc.text(`Date: ${new Date().toLocaleDateString()}`);
  doc.text('Customer: PT Gasindo');
  doc.text('Product: LPG Cylinder 12kg');
  doc.text('Quantity: 10');
  doc.text('Total: Rp 1,500,000');
  doc.moveDown();
  doc.text('Status: PAID', { align: 'right' });
  doc.end();
});

app.get('/api/delivery-note/:id', (req, res) => {
  const { id } = req.params;
  const doc = new PDFDocument();
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `inline; filename=delivery_note_${id}.pdf`);
  doc.pipe(res);
  doc.fontSize(20).text('CERGAS - Delivery Note', { align: 'center' });
  doc.moveDown();
  doc.fontSize(12).text(`Delivery Note ID: ${id}`);
  doc.text(`Date: ${new Date().toLocaleDateString()}`);
  doc.text('Driver: Budi Santoso');
  doc.text('Truck No: B 1234 CD');
  doc.text('Destination: Retail Agent Jakarta');
  doc.moveDown();
  doc.text('Items:', { underline: true });
  doc.text('- 5x LPG Cylinder 12kg (Full)');
  doc.text('- 2x LPG Cylinder 12kg (Empty Return)');
  doc.end();
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
