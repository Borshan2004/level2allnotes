import { Router } from 'express';

import { auth } from '../../middleware/auth';
import { Userrole } from '../../../generated/prisma/enums';
import { Reviewscontroller } from './review.controller';






const route = Router();


route.post('/',auth(Userrole.Ternant),Reviewscontroller.cretereview);


export const ReviewsRoute = route;