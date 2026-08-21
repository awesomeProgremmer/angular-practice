import { HttpErrorResponse } from '@angular/common/http';
import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
     console.log('Error Interceptor added');
  return next(req).pipe(
  

    catchError((error: HttpErrorResponse) => {

      console.error(
        '❌ HTTP Error:',
        error.status,
        error.message
      );

      if (error.status === 401) {
        console.log('🔐 Unauthorized - redirect to login');
      }

      if (error.status === 403) {
        console.log('🚫 Forbidden - user has no permission');
      }

      if (error.status === 500) {
        console.log('🔥 Server error');
      }

      return throwError(() => error);
    })

  );
};