import { ChangeDetectorRef, Component, Input, inject } from '@angular/core';
import { ColorsComponent } from '../colors/colors.component';
import { GameComponent } from '../game/game.component';
import { colorsService } from '../services/colors.service';
import { CheckLineComponent } from '../check-line/check-line.component';




@Component({
  selector: 'app-board-game',
  standalone: true,
  imports: [ColorsComponent, GameComponent, CheckLineComponent],
  templateUrl: './board-game.component.html',
  styleUrl: './board-game.component.css'
})
export class BoardGameComponent {
  srvColor: colorsService = inject(colorsService)
  indexForSending: number = -1
  indexForChecking: number = -1
  indexForFinish: number = -1
  flag:number=0
  constructor(private cdRef: ChangeDetectorRef) {
    
  }
  ngOnInit() {
    this.srvColor.random();
  }
ngAfterViewChecked(){
  this.cdRef.detectChanges()
}
  sendToChiled(index: number) {
    this.indexForSending = index
    if(this.srvColor.last==index){
      this.flag=this.flag+1
    }
  }

  sentToCheckLine(index: number) {

    this.indexForChecking = index;

  }

  finish(index: number): void {
   
       this.indexForFinish = index
    
   

  }

  again(): void {
    window.location.reload()
  }
}