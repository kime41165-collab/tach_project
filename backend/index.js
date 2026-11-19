const express = require('express');
const mongoose = require('mongoose');

//require routes
const userRoute = require('./routes/userRoute');
const categoryRoute = require('./routes/categoryRoute');
const app = express();

require('dotenv').config()

const port = process.env.PORT || 3000;
const mongoURI = process.env.MONGODB_URI; // mongo_uri from .env
//use cross origin resource sharing
const cors = require('cors');
app.use(express.json());
app.use(cors());

//register routes
app.use('/api/users', userRoute);
app.use('/api/category',categoryRoute);

app.get('/', (req, res) => {
  res.send('Welcome to the API');
});

mongoose.connect(mongoURI)
  .then(() => console.log('Connected!'));
  
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

