
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// In production, serve the dist folder
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
} else {
  // In development, you might have a proxy or just handle API routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', hospital: 'Janakpur Grandy Hospital' });
  });

  app.post('/api/appointment', (req, res) => {
    const { name, phone, department, date, message } = req.body;
    console.log(`New Appointment Request: ${name} (${phone}) for ${department} on ${date}. Message: ${message}`);
    res.status(200).json({ success: true, message: 'Appointment request received' });
  });

  app.post('/api/contact', (req, res) => {
    const { name, email, phone, message } = req.body;
    console.log(`New contact message from ${name} (${email}, ${phone}): ${message}`);
    res.status(200).json({ success: true, message: 'Message received' });
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
