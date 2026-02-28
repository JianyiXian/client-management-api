import express from 'express';
import {
    getClients,
    createClient,
    getClientById,
    updateClient,
    deleteClient,
    addFamilyMember,
    updateFamilyMember,
    deleteFamilyMember
} from '../controllers/clientController';

const router = express.Router();

router.get('/', getClients);
router.get('/:id', getClientById);
router.post('/', createClient);
router.put('/:id', updateClient);
router.delete('/:id', deleteClient);
router.post('/:id/family-members', addFamilyMember);
router.put('/:id/family-members/:memberId', updateFamilyMember);
router.delete('/:id/family-members/:memberId', deleteFamilyMember);

export default router;
