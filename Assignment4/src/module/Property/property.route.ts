import { Router } from 'express';

import { auth } from '../../middleware/auth';
import { Userrole } from '../../../generated/prisma/enums';
import { PropertyController } from './property.controller';





const route = Router();



route.get('/',PropertyController.getAllproperty);
route.get('/:id',PropertyController.getproperty_by_id);

export const PropertyRoute = route;