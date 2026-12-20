require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

const allowed = process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',') : '*';
app.use(cors({ origin: allowed }));
// images base64 me aati hain, isliye limit thodi badhayi hai
app.use(express.json({ limit: '5mb' }));

app.get('/', (req, res) => res.send('Social app API is running'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/posts', require('./routes/posts'));

// last me ek simple error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Something went wrong on the server' });
});

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
