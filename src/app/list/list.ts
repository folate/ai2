import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-list',
  styleUrl: './list.scss',
  templateUrl: './list.html',
})
export class List {
  protected list:string[] = [];

  protected add(text: string) {
    if (text.trim().length <= 0) {return}
    this.list.push(text);
  }

  protected remove(id: number) {
    this.list.splice(id, 1);
  }
}
