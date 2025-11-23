const express = require('express');
const cors = require('cors');
const {sequelize} = require('./models');

const app = express();
app.use(cors());
app.use(express.json());


app.use('/api/atuh', require('./routes/auth'));
app.use('/api/employees', require('./routes/employee'));
app.use('/api/teams', require('./routes/teams'));

sequelize.sync({alter: true}.then(() => {
    console.log("Database synced");
    app.listen(process.env.PORT, () => console.log("Server running"));
}));