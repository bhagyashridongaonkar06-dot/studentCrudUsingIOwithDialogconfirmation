import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { IstdArr } from 'src/app/models/interfaces';
import { UuidService } from 'src/app/services/uuid.service';

@Component({
  selector: 'app-std-form',
  templateUrl: './std-form.component.html',
  styleUrls: ['./std-form.component.scss']
})
export class StdFormComponent implements OnInit, OnChanges {
  @ViewChild('stdForm') stdFormRef !: NgForm
  @Input() getEditStd !: IstdArr
  @Output() emitNewStd: EventEmitter<IstdArr> = new EventEmitter<IstdArr>()
  @Output() emitUpdateStd: EventEmitter<IstdArr> = new EventEmitter<IstdArr>()

  isInEditMode: boolean = false


  constructor(private _uuid: UuidService) { }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['getEditStd'].currentValue) {
      // let editStd = changes['getEdidStd'].currentValue
      this.stdFormRef.form.patchValue(this.getEditStd)
      this.isInEditMode = true
      // console.log(this.getEditStd)
    }
  }

  ngOnInit(): void {
  }

  onStdAdd() {
    if (this.stdFormRef.form.invalid) {
      this.stdFormRef.form.markAllAsTouched()
    } else {
      let newStd = { ...this.stdFormRef.form.value, stdId: this._uuid.getUniqueId() }
      this.stdFormRef.reset()
      this.emitNewStd.emit(newStd)
    }
  }

  onStdUpdate() {
    if (this.stdFormRef.invalid) {
      this.stdFormRef.form.markAllAsTouched()
    } else {
      let updateId = this.getEditStd.stdId
      let updateObj = { ...this.stdFormRef.form.value, stdId: updateId }
      this.isInEditMode = false
      this.stdFormRef.reset()
      this.emitUpdateStd.emit(updateObj)
    }

  }


}
