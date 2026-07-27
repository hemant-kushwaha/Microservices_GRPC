import { Observable } from 'rxjs';

export interface UserService {
  getUser(data: { id: number }): Observable<{
    id: number;
    name: string;
    email: string;
  }>;
}
