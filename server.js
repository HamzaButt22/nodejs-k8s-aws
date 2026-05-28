const express = require('express');
const os = require('os');
const app = express();

let visitorCount = 0;

app.get('/', (req, res) => {
  visitorCount++;
  res.send(`
    <html>
      <body style="font-family: Arial; text-align: center; margin-top: 100px;">
        <h1>Node.js App on Kubernetes</h1>
        <p><b>Timestamp:</b> ${new Date().toISOString()}</p>
        <p><b>Container ID:</b> ${os.hostname()}</p>
        <p><b>Visitor Count:</b> ${visitorCount}</p>
      </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.listen(3000, () => console.log('Server running on port 3000'));