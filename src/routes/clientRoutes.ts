import express from 'express';
import {
    getClients,
    createClient,
    getClientById,
    updateClient,
    deleteClient
} from '../controllers/clientController';

const router = express.Router();

router.get('/', getClients);
router.get('/:id', getClientById);
router.post('/', createClient);
router.put('/:id', updateClient);
router.delete('/:id', deleteClient);

export default router;
