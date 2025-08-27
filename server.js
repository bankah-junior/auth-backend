require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./src/app');

(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  app.listen(process.env.PORT, () =>
    console.log(`API running on :${process.env.PORT}`)
  );
})();
