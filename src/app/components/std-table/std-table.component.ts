import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { IstdArr } from 'src/app/models/interfaces';
import { GetConfirmforDeleteComponent } from '../get-confirmfor-delete/get-confirmfor-delete.component';
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-std-table',
  templateUrl: './std-table.component.html',
  styleUrls: ['./std-table.component.scss']
})
export class StdTableComponent implements OnInit {

  @Input() btnDisable !: string
 @Input() studentsArr !: IstdArr[]
 @Output() emitEditStd : EventEmitter<IstdArr> = new EventEmitter<IstdArr>()
 @Output() emitRemoveStd : EventEmitter<string> = new EventEmitter<string>()
  constructor(private _matDialogue : MatDialog,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
  }

   trackStdById(index : number, stdsArr:IstdArr){
    return stdsArr.stdId
  }

  onStdEdit(editStd : IstdArr){
    this.emitEditStd.emit(editStd)
  }

  onCheckChange(stdObj : IstdArr){
    stdObj.isActive   = stdObj.isActive === "Active" ? "Inactive" : "Active"
  }

  onStdRemove(stdid : string){
    let config = new MatDialogConfig();
    config.width = '400px',
    config.disableClose = true
    let confirmRef = this._matDialogue.open(GetConfirmforDeleteComponent, config)
    
    confirmRef.afterClosed().subscribe(res =>{
      if(res){
        this.emitRemoveStd.emit(stdid)
      }else{
        this._snackbar.errorMsg(`unable to remove the student with id ${stdid}`)
      }
    })
  }
}
