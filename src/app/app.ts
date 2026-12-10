import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { List } from './list/list';
import { Random } from './random/random';

@Component({
  imports: [RouterOutlet, List, Random],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('lab12');
  protected someString: string = "przykład";
}
