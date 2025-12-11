import { Request } from 'express';
import { User } from '../../modules/users/entities/user.entity';

export interface UserRequest extends Request {
  user: User;
}
