import { Component, Input, SimpleChanges, inject, output } from '@angular/core';
import { colorsService } from '../services/colors.service';

@Component({
  selector: 'app-check-line',
  standalone: true,
  imports: [],
  templateUrl: './check-line.component.html',
  styleUrl: './check-line.component.css'
})
export class CheckLineComponent {
  srvColor: colorsService = inject(colorsService);
  @Input()
  indexLine: number = -1
  indexForFinish=output<number>()
  
  ngOnChanges(change: SimpleChanges) {  
    if (this.indexLine > -1 && !change['indexLine'].isFirstChange()){
      this.checkLine()
    }
      
  }

  checkLine(){
    console.log(this.indexLine)
    let black:number=0;
    let white:number=0
    //let flag:boolean=false;
    for (let i = 0; i < this.srvColor.getLine(this.indexLine).length ; i++) {
      for (let j   = 0; j < this.srvColor.randomColors.length ; j++) {
        if(this.srvColor.getLine(this.indexLine)[i]==this.srvColor.randomColors[i]){
          black++
          break;
        }
        else if(this.srvColor.getLine(this.indexLine)[i]==this.srvColor.randomColors[j]){
          white++
          break;
        } 
      }
    }
    if(black!=4 && this.indexLine==7)
      this.indexForFinish.emit(8)
    else if(black==4){
      this.indexForFinish.emit(this.indexLine)
      
    }
    else
      this.srvColor.drawResult(this.indexLine,black,white);
  }

  
}
