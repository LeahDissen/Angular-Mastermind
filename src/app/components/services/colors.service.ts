import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class colorsService {

  constructor() { }
  // 
  colors: string[] = [  "#d63384" ,"#dc3545", "#fd7e14","#ffc107","#20c997", "#0dcaf0"]

  randomColors: string[] = []
  last:number=- 1
  mat: string[][] = [["", "", "", ""],
  ["", "", "", ""],
  ["", "", "", ""],
  ["", "", "", ""],
  ["", "", "", ""],
  ["", "", "", ""],
  ["", "", "", ""],
  ["", "", "", ""]]

  result: string[][] = [["", "", "", ""],
  ["", "", "", ""],
  ["", "", "", ""],
  ["", "", "", ""],
  ["", "", "", ""],
  ["", "", "", ""],
  ["", "", "", ""],
  ["", "", "", ""]]

  getAll(): string[] {
    return this.colors;
  }

  getAllMat(): string[][] {
    return this.mat
  }

  getAllRsult(): string[][] {
    return this.result
  }

  getByIndex(index: number): string {
    return this.colors[index];
  }

  random(): void {
    let i = 0;
    let index = 0;
    while (i < 4) {
      let currentNumberColor: number = Math.floor(Math.random() * this.colors.length)
      for (index = 0; index < i; index++) {
        if (currentNumberColor === this.colors.indexOf(this.randomColors[index]))
          break;
      }
      if (index == i) {
        this.randomColors[i] = this.colors[currentNumberColor];
        i++;
      }
    }

  }

  draw(i: number, j: number, color: number): void {
    this.mat[i][j] = this.colors[color];
  }

  getLine(index: number): string[] {
    return this.mat[index];
  }

  getRandom(): string[] {
    return this.randomColors;
  }

  drawResult(indexForLine: number, black: number, white: number): void {
    let len= black+white;
    for (let index = 0; index <len; ) {
      let currentRandom: number = Math.floor(Math.random() * 2)
      if(currentRandom&&black){
        this.result[indexForLine][index]='black'
        black--;
        index++;
      }
      if(!currentRandom&&white){
        this.result[indexForLine][index]='white'
        white--;
        index++;
      }
    }


  }
}