
const express = require('express');
const app = express();

const dogRouter = require('./routes/dog');

app.use('/dog', dogRouter);

const PORT = process.env.PORT || 30000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});