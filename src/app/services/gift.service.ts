import { Injectable } from '@angular/core';
import { Gift } from '../models/gift.model';

@Injectable({
  providedIn: 'root'
})
export class GiftServicesService {
  constructor() { }
  
  ArryGifts:Gift[]=[{id:0,name:'car',donor:'Leah',price:70},
    {id:1,name:'dipartment',donor:'Ayala',price:100},
    {id:2,name:'kitchen',donor:'Dan',price:60},
    {id:3,name:'bedRoom',donor:'Tammar',price:50}]
    ID:number=4;
  newGift:Gift={id:0,name:'',donor:'',price:0};

  getAll():Gift[]{   
    return this.ArryGifts;
  }

  getById(index:number):Gift{
    return this.ArryGifts[index];
  }

  addGift(name:string,donor:string,price:number):void{
    this.newGift={id:this.ID,name:name,donor:donor,price:price};
    this.ArryGifts.push(this.newGift);
    this.ID++;
  }

  updateGift(gift:Gift):void{
    this.newGift=this.getById(gift.id);
    this.newGift.donor=gift.donor;
    this.newGift.name=gift.name;
    this.newGift.price=gift.price;
  }

  delete(index:number):void{
    this.ArryGifts.splice(index,1);
  }

}
