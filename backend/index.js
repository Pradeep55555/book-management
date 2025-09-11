const express = require('express');
const cors = require('cors');
require('dotenv').config();
require('./models/db'); 

const bookRoutes = require('./routes/bookRoutes');

const app = express();
app.use(cors());
app.use(express.json());


app.use('/api', bookRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
