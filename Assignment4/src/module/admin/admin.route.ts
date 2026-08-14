import { Router } from 'express';

const route = Router();

import { adminController } from './admin.controller';
import { auth } from '../../middleware/auth';
import { Userrole } from '../../../generated/prisma/enums';

route.get('/users', auth(Userrole.Admin), adminController.getAllUsers_controller);
route.patch('/users/:id', auth(Userrole.Admin), adminController.updateUserStatus_controller);
route.get('/properties', auth(Userrole.Admin), adminController.getAllProperties_controller);
route.get('/rentals', auth(Userrole.Admin), adminController.getAllRentalRequests_controller);


export const adminRoute = route;