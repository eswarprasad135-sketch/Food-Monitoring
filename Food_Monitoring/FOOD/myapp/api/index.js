const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors());

let sensorData = { temperature: 0, mq3: 0, mq4: 0, gasDetected: false };

app.post('/data', (req, res) => {
  const { temperature, mq3, mq4 } = req.body;
  sensorData = {
    temperature,
    mq3,
    mq4,
    gasDetected: mq4 > 400
  };
  console.log("Received data:", sensorData);
  res.sendStatus(200);
});

app.get('/data', (req, res) => {
  res.json(sensorData);
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
