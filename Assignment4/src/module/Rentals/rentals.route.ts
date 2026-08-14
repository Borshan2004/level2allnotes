import { Router } from 'express';

import { auth } from '../../middleware/auth';
import { Userrole } from '../../../generated/prisma/enums';
import { RentalsController } from './rentals.controller';




const route = Router();


route.post('/',auth(Userrole.Ternant),RentalsController.createrentalRequest);
route.get('/',RentalsController.getrentalRequests);
route.get('/:id',RentalsController.getrentalRequests_by_id);

export const RentalsRoute = route;