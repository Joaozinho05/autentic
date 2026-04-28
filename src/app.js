import 'dotenv/config'; // ← SEMPRE PRIMEIRA LINHA
import express from 'express';
import sequelize from './config/database.js';
import './model/usuario.model.js'
import cors from 'cors';

const app = express();

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

app.use('/auth',routerUser)
app.use(

)

sequelize.sync({ alter: true }).then(() => {
  app.listen(process.env.PORT, () =>
    console.log(`Servidor rodando na porta ${process.env.PORT}`)
  );
});

