import { Component, inject, output } from '@angular/core';
import { colorsService } from '../services/colors.service';
@Component({
  selector: 'app-colors',
  standalone: true,
  imports: [],
  templateUrl: './colors.component.html',
  styleUrl: './colors.component.css'
})
export class ColorsComponent {
  srvColor: colorsService = inject(colorsService);
  indexColor = output<number>();

  sendColorToGame(i: number) {
    //alert(`i am color ${i}`)
    this.indexColor.emit(i);
  }

}
