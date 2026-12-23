import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search',
})
export class SearchPipe implements PipeTransform {
  transform(allRecipe: any[], searchKey: string): any[] {

    if (!allRecipe) {
      return [];
    }

    if (!searchKey || searchKey.trim() === '') {
      return allRecipe;
    }

    return allRecipe.filter((rec: any) =>
      rec.name?.toLowerCase().includes(searchKey.trim().toLowerCase())
    );
  }
}