import express from 'express';
import {
  getAllEntries,
  getEntryById,
  createEntry,
  updateEntry,
  deleteEntry
} from '../controllers/entriesController.js';
import { authenticateToken } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.use(authenticateToken);

router.get('/', getAllEntries);
router.get('/:id', getEntryById);
router.post('/', upload.single('poster'), createEntry);
router.put('/:id', upload.single('poster'), updateEntry);
router.delete('/:id', deleteEntry);

export default router;