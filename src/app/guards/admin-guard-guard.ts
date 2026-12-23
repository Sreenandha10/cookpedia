import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const adminGuardGuard: CanActivateFn = (route, state) => {


  let router = inject(Router)
  if (sessionStorage.getItem('token') && sessionStorage.getItem('user')) {
    let role = JSON.parse(sessionStorage.getItem('user') || '').role
    if (role == 'Admin') {
      return true
    }
  }
  sessionStorage.clear()
  alert('"Unautorized access please login"')
  router.navigateByUrl('/login')
  return false
};
