
import { Component, OnDestroy, OnInit } from '@angular/core';
import { IonContent } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';

/** Translater */
import { TranslateModule} from '@ngx-translate/core';

import { RouterOutlet } from '@angular/router';



/* Private types ---------------------------------------------------------------------------------*/

/* Public types ----------------------------------------------------------------------------------*/
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: 
  [ CommonModule,
    IonContent,
    RouterOutlet,
    TranslateModule]
})

export class HomePage implements OnInit, OnDestroy {

  /* Private properties --------------------------------------------------------------------------*/
  private readonly TAG = HomePage.name;

  /* Public properties ---------------------------------------------------------------------------*/
  /* Public references ---------------------------------------------------------------------------*/

  /* Constructor ---------------------------------------------------------------------------------*/
  constructor(){}
  /* Lifecycle hooks -----------------------------------------------------------------------------*/
  async ngOnInit(): Promise<void> {

  }

  async ngOnDestroy(): Promise<void> {

  }

  /* Event handlers ------------------------------------------------------------------------------*/

  /* Private methods -----------------------------------------------------------------------------*/

  /* Public methods ------------------------------------------------------------------------------*/
}

/* END OF FILE ************************************************************************************/