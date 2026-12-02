import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  constructor(private _sanckbar : MatSnackBar) { }

  successMsg(msg : string){
    this._sanckbar.open(msg, 'close',{
      horizontalPosition :'left',
      verticalPosition : 'top',
      panelClass : ['success-snacknar']
    })
  }

  
  errorMsg(msg : string){
    this._sanckbar.open(msg, 'close',{
      horizontalPosition :'left',
      verticalPosition : 'top',
      panelClass : ['error-snacknar']
    })
  }
}
