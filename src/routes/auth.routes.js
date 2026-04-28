import { Router } from 'express';
import * as auth from '../controller/auth.controller.js'

const routerUser = Router();

// Criar as rotas
routerUser.get('/', auth.getAllUsers); // READ all
routerUser.get('/:id', auth.getUserById); // READ id
routerUser.post('/criar', auth.createUser); // CREATE

export default routerUser;