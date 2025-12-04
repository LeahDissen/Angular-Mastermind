import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { GiftComponent } from './components/gift/gift.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,GiftComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'project';
}
