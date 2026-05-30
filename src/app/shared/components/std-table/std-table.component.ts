import { Component, OnInit } from '@angular/core';
import { Istd } from '../../models/std';
import { StdService } from '../../services/std.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { SnackBarService } from '../../services/snack-bar.service';
import { GetConfirmComponent } from './get-confirm/get-confirm.component';
import { config } from 'rxjs';

@Component({
  selector: 'app-std-table',
  templateUrl: './std-table.component.html',
  styleUrls: ['./std-table.component.scss']
})
export class StdTableComponent implements OnInit {
getStdArr !: Array<Istd>
  constructor(
    private _stdService : StdService,
    private _matDialog : MatDialog,
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void {
    this.fetchstd()
  }

fetchstd(){
  this._stdService.fetchStd()
  .subscribe({
    next : res => {
      this.getStdArr = res
    },
    error : err => {
      console.log(err);
      
    }
  })

}

onEdit(obj: Istd){
  this._stdService.emitedit(obj)
}

trackByFun(index: number, std: Istd){
  return std.stdId
}


onRemove(id:string){


  let config = new MatDialogConfig()
  config.width = '350px'
  config.disableClose = true
  config.data = `Are you sure, you want to remove the student with id ${id} ?`
  let matr = this._matDialog.open(GetConfirmComponent, config)
matr.afterClosed().subscribe(confirm => {
  if(confirm){
    this._stdService.onRemove(id)
    .subscribe({
      next : res => {
        this._snackBar.openSnackbar(res.msg)
      },
      error : err => {
        this._snackBar.openSnackbar(err.msg)

      }
    })
  }
})

}


}
