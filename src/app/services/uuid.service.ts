import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UuidService {

  constructor() { }

  getUniqueId(){
    return crypto.randomUUID()
  }
}
