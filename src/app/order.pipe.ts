import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'order'
})
export class OrderPipe implements PipeTransform {

  transform(value: any[], field: string): any[] {

    if(!value) return [];
    return[...value].sort((a,b) => {
      if(a[field] < b[field]) return -1;
      if(a[field] > b[field]) return 1;
      return 0;
    });
  }

}
