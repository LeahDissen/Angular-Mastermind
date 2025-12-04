import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BoardGameComponent } from './components/board-game/board-game.component';
import { ColorsComponent } from './components/colors/colors.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,BoardGameComponent,ColorsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'bool';
}
