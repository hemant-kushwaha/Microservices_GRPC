import { Observable } from 'rxjs';

export interface GreetingService {
  sayHello(data: { name: string }): Observable<{
    message: string;
  }>;

  greetUser(data: { id: number }): Observable<{
    message: string;
  }>;
}
