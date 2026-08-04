const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./docs/swagger.json');
const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const pillarRoutes = require('./routes/pillarRoutes');
const goalRoutes = require('./routes/goalRoutes');
const itemRoutes = require('./routes/itemRoutes');
const actionRoutes = require('./routes/actionRoutes');
const authMiddleware = require('./middleware/authMiddleware');

const app = express();
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(authMiddleware);
app.use('/students', studentRoutes);
app.use('/pillars', pillarRoutes);
app.use('/goals', goalRoutes);
app.use('/items', itemRoutes);
app.use('/actions', actionRoutes);

app.use((err, req, res, next) => {
  if (err.status && err.message) {
    return res.status(err.status).json({ error: err.message });
  }
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
