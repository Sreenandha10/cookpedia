import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const userGuardGuard: CanActivateFn = (route, state) => {
  let router = inject(Router)
  if (sessionStorage.getItem('token') && sessionStorage.getItem('user')) {
    let role = JSON.parse(sessionStorage.getItem('user') || '').role
    if (role == 'User') {
      return true
    }
  }
  alert('"Unautorized access please login"')
  router.navigateByUrl('/login')
  return false
};
