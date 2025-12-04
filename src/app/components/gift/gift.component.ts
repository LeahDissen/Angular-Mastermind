import { Component, inject } from '@angular/core';
import { GiftServicesService } from '../../services/gift.service';
import { Gift } from '../../models/gift.model';
import { AddGiftComponent } from '../add-gift/add-gift.component';

@Component({
  selector: 'app-gift',
  standalone: true,
  imports: [AddGiftComponent],
  templateUrl: './gift.component.html',
  styleUrl: './gift.component.css'
})
export class GiftComponent {
  srvGifts:GiftServicesService=inject(GiftServicesService)
  listGift:Gift[]=[]
  indexForAdd:number=-1
  ngOnInit(){
    this.listGift=this.srvGifts.getAll();
  }

  delete(index:number){
    this.srvGifts.delete(index);
  }

  add(){
    this.indexForAdd=-1;
  }

  update(index:number){
    this.indexForAdd=index;
  }
}
