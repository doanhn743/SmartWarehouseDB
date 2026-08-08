
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'uppercaseFirstPipe'
})
export class UppercaseFirstPipePipe implements PipeTransform {

  /* Constructor ---------------------------------------------------------------------------------*/
  
  /* Public methods ------------------------------------------------------------------------------*/
  transform(value: string | null | undefined): string {

    if (!value) {
      return '';
    }

    return value
      .trim()
      .split(/\s+/)
      .map(word =>
        word.charAt(0).toUpperCase() + word.slice(1)
      )
      .join(' ');
  }

}

/* END OF FILE ************************************************************************************/