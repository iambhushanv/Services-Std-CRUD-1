import { Injectable } from '@angular/core';
import { Ires, Istd } from '../models/std';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StdService {

stdArr: Array<Istd> = [
    {
      fname: 'Jhon',
      lname: 'Doe',
      email: 'jhon@gmail.com',
      contact: 1234567890,
      stdId: '123',
      isActive: true
    },
    {
      fname: 'Michael',
      lname: 'Johnson',
      email: 'michael@gmail.com',
      contact: 9876543210,
      stdId: '124',
      isActive: false
    },
    {
      fname: 'Emily',
      lname: 'Davis',
      email: 'emily@gmail.com',
      contact: 9123456780,
      stdId: '125',
      isActive: true
    },

  ]

  editSubject$ : Subject<Istd> = new Subject<Istd>()

  getEditObj$ : Observable<Istd> = this.editSubject$.asObservable()

  emitedit(obj: Istd){
    this.editSubject$.next(obj)
  }

  constructor() { }

fetchStd() : Observable<Array<Istd>>{
  return of(this.stdArr)
}

onAdd(obj : Istd): Observable<Ires<Istd>>{
this.stdArr.unshift(obj)
return of({
  msg: `The student with id ${obj.stdId} is added successfully !!!`,
  data : obj
})
}

onUpdate(obj: Istd): Observable<Ires<Istd>>{
  let getIndex = this.stdArr.findIndex(s => s.stdId === obj.stdId)
  this.stdArr[getIndex] = obj
  return of({
  msg: `The student with id ${obj.stdId} is updated successfully !!!`,
  data : obj
})
}

onRemove(id:string){
  let getIndex = this.stdArr.findIndex(s => s.stdId === id)
let arr = this.stdArr.splice(getIndex, 1)
 return of({
  msg: `The student with id ${id} is removed successfully !!!`,
  data : arr[0]
})
}

}
