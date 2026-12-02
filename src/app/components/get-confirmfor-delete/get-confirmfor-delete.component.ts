import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confirmfor-delete',
  templateUrl: './get-confirmfor-delete.component.html',
  styleUrls: ['./get-confirmfor-delete.component.scss']
})
export class GetConfirmforDeleteComponent implements OnInit {

  removeMsg !: string
  constructor(private _matRef : MatDialogRef<GetConfirmforDeleteComponent>) { }
  @Inject(MAT_DIALOG_DATA) isConfirmData !: string | {}
  ngOnInit(): void {
  }


  onclose(isconfirm : boolean){
    this._matRef.close(isconfirm)
  }
}
