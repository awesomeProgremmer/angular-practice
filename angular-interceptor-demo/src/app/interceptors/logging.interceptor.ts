import { HttpInterceptorFn , HttpResponse} from '@angular/common/http';
import { tap } from 'rxjs';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
     console.log('➡️ Request:', req.method, req.url);
  return next(req).pipe(
    tap({
      next: (event) =>{
        console.log('Response', event);
      },
      error: (error) => {
        console.log('Error:', error);
        }

    })
  )
};
