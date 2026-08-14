import { Router } from 'express';

import { auth } from '../../middleware/auth';
import { Userrole } from '../../../generated/prisma/enums';
import { CategoryController } from './catagory.controller';

const route = Router();


route.post('/',CategoryController.createcatagory);
route.get('/',CategoryController.getCategories);


export const CategoryRoute = route;