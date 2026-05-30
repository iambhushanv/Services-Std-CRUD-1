import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istd } from '../../models/std';
import { StdService } from '../../services/std.service';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-std-form',
  templateUrl: './std-form.component.html',
  styleUrls: ['./std-form.component.scss']
})
export class StdFormComponent implements OnInit {
isInEditMode : boolean = false
@ViewChild('stdform') stdform !: NgForm

  constructor(
    private _stdService : StdService,
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void {
    this.onPatch()
  }

  editObj !: Istd

  onAdd(){
    if(this.stdform.valid){
      let newstd : Istd = {...this.stdform.value, stdId: Date.now().toString()}

      this._stdService.onAdd(newstd)
      .subscribe({
        next : res => {
          this._snackBar.openSnackbar(res.msg)
          this.stdform.reset()
        },
        error : err => {
          this._snackBar.openSnackbar(err.msg)

        }
      })
    }
  }

  onPatch(){
    this._stdService.getEditObj$
    .subscribe(data => {
      this.editObj = data
      this.stdform.form.patchValue(this.editObj)
      this.isInEditMode = true
    })
  }

  onUpdate(){
    if(this.stdform.valid){
      let updatedStd: Istd = {...this.stdform.value, stdId : this.editObj.stdId}

      this._stdService.onUpdate(updatedStd)
      .subscribe({
        next: res => {
          this._snackBar.openSnackbar(res.msg)
          this.stdform.reset()
          this.isInEditMode = false
        },
        error : err => {
          this._snackBar.openSnackbar(err.msg)

        }
      })
    }
  }

}
