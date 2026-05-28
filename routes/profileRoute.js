import express from 'express'
import { getProfiles } from '../controllers/profileController.js'

const profileRouter = express.Router();

profileRouter.get('/', getProfiles);

export default profileRouter;