import { Component, OnInit } from '@angular/core';
import { studentsArr } from '../../const/stdArr';
import { IstdArr } from '../../models/interfaces';
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-std-dashboard',
  templateUrl: './std-dashboard.component.html',
  styleUrls: ['./std-dashboard.component.scss']
})
export class StdDashboardComponent implements OnInit {

  disableremoveBtn !: string
  stdsArr : IstdArr[] = studentsArr
  constructor(private _snackbar: SnackbarService) { }

  ngOnInit(): void {
  }

  onAddStd(newStd : IstdArr){
    this.stdsArr.unshift(newStd)
    console.log(newStd)
    this._snackbar.successMsg(`New Student with name ${newStd.stdId} is created successfully`)
  }

  sendEditStd !: IstdArr
  onEditStd(editStd : IstdArr){
    this.sendEditStd = editStd
    this.disableremoveBtn = editStd.stdId
  }
  
  onUpdateStd(updateStd : IstdArr){
    let updateIdx = this.stdsArr.findIndex(s => s.stdId === updateStd.stdId)
    this.stdsArr[updateIdx] = updateStd
    this._snackbar.successMsg(`Student with name ${updateStd.stdId} is Updated successfully`)
    this.disableremoveBtn = ''
  }

  onRemoveStd(removeId : string){
    let removeIdx = this.stdsArr.findIndex(s => s.stdId === removeId)
    this.stdsArr.splice(removeIdx, 1)
    this._snackbar.successMsg(`Student with id ${removeId} is removed successfully`)

  }
 
}