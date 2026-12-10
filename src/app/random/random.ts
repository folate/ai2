import { Component, inject, input } from '@angular/core';
import { Random as RandomService } from '../random';

@Component({
  selector: 'app-random',
  styleUrl: './random.scss',
  templateUrl: './random.html',
})
export class Random {
  protected randomService = inject(RandomService);

  max = input.required<number>();
  protected value = 0;
  protected color = "black";
  protected comment = "";

  protected draw() {
    this.value = this.randomService.random(this.max());
    if (this.value <= 0.5 * this.max()) {
      this.color = "green";
      this.comment = "liczba jest mniejsza lub równa połowie zakresu"
    } else {
      this.color = "red";
      this.comment = "liczba jest większa od połowy zakresu"
    }
  }
}
