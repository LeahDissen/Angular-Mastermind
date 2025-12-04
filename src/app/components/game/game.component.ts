import { Component, Input, SimpleChanges, inject, output } from '@angular/core';
import { colorsService } from '../services/colors.service';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [],
  templateUrl: './game.component.html',
  styleUrl: './game.component.css'
})

export class GameComponent {

  srvColor: colorsService = inject(colorsService)
  indexForLine: number = 0
  indexForCol: number = 0
  @Input()
  indexColor: number = -1
  @Input()
  flag: number = 0
  lineNumber=output<number>();

  ngOnChanges(change: SimpleChanges) {   
    if (this.flag > 0 && !change['flag'].isFirstChange()){
        this.drawTheCircle() 
      this.flag=0
    }
      else{
    if (this.indexColor > -1 && !change['indexColor'].isFirstChange())
      this.drawTheCircle()}
 
  }

  drawTheCircle () {
    if (this.checkDuplicate()) {
     
      this.srvColor.draw(this.indexForCol, this.indexForLine, this.indexColor)
      this.srvColor.last=this.indexColor
      this.indexForLine = (this.indexForLine + 1) % 4;
      if (this.indexForLine == 0) {
        this.lineNumber.emit(this.indexForCol)
        this.indexForCol++
      }
    }
  }
  
  checkDuplicate(): boolean {
    if(this.srvColor.mat[this.indexForCol].includes(this.srvColor.colors[this.indexColor]))
        return false;
    return true;
  }

}