const express = require('express');
const os = require('os');
const app = express();

let visitorCount = 0;

app.get('/', (req, res) => {
  visitorCount++;
  res.send(`
    <html>
      <body style="font-family: Arial; text-align: center; margin-top: 100px; background: #f0f4f8;">
        <div style="background: white; max-width: 500px; margin: auto; padding: 40px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
          <h1 style="color: #232f3e;">🚀 Node.js App on Kubernetes</h1>
          <hr/>
          <p><b>Timestamp:</b> ${new Date().toISOString()}</p>
          <p><b>Container ID:</b> ${os.hostname()}</p>
          <p><b>Visitor Count:</b> ${visitorCount}</p>
          <p style="color: green;"><b>Status:</b> Running on AWS ☁️</p>
        </div>
      </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.listen(3000, () => console.log('Server running on port 3000'));