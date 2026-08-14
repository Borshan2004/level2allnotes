import { Router } from 'express';
import { landlordController } from './landlord.controller';
import { auth } from '../../middleware/auth';
import { Userrole } from '../../../generated/prisma/enums';

const route = Router();


route.post('/properties',auth(Userrole.Landlord),landlordController.createProperty);
route.put('/properties/:id',auth(Userrole.Landlord),landlordController.updateProperty_put);
route.delete('/properties/:id',auth(Userrole.Landlord),landlordController.deleteProperty);
route.get('/requests',landlordController.getallrentalrequests)
route.patch('/requests/:id',landlordController.rentalrequstpathch)
export const landlordRoute = route;



