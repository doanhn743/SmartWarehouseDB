
/* Imports ---------------------------------------------------------------------------------------*/
import { Component, Input, OnInit, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QrScanService } from './qr-scan.service';
import { LoggingService } from '../common/services/logging.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { tap } from 'rxjs';

@Component({
  selector: 'app-qr-scan',
  imports: [CommonModule],
  templateUrl: './qr-scan.html',
  styleUrl: './qr-scan.scss',
})

/* Private types ---------------------------------------------------------------------------------*/

/* Public types ----------------------------------------------------------------------------------*/

export class QrScan implements OnInit {

  /* Private properties --------------------------------------------------------------------------*/
  private readonly TAG = QrScan.name;
  private qrSize: number | null = null;

  /* Public properties ---------------------------------------------------------------------------*/

  /* Protected properties ------------------------------------------------------------------------*/
  /* Public references ---------------------------------------------------------------------------*/
  @Input() set size(size : number)
  {
    this.qrSize = size ?? 40;
  }

  /* Constructor ---------------------------------------------------------------------------------*/
  constructor(
      private readonly logger : LoggingService,
      private readonly destroyRef: DestroyRef,
      private readonly qrScanService: QrScanService) 
  {}

  /* Lifecycle hooks -----------------------------------------------------------------------------*/
  ngOnInit(): void {
    this.qrScanService.qrResult$.pipe(
      takeUntilDestroyed(this.destroyRef),
      tap((result) => {
        this.logger.info(this.TAG, "QR Result : ", result?.text);
      })
    ).subscribe()
  }

  /* Event handlers ------------------------------------------------------------------------------*/

  /* Private methods -----------------------------------------------------------------------------*/

  /* Protected methods ---------------------------------------------------------------------------*/
  protected get qrStyle(): Record<string, string> {
    return {
      width: `${this.qrSize}px`,
      height: `${this.qrSize}px`
    };
  }

  protected onOpenScan() {
    this.qrScanService.scanQR();
  }
  /* Public methods ------------------------------------------------------------------------------*/
}

/* END OF FILE ************************************************************************************/