
import { Injectable } from '@angular/core';

import {
  CapacitorBarcodeScanner,
  CapacitorBarcodeScannerTypeHint
} from '@capacitor/barcode-scanner';

import { ScanResult } from './qr-scan.model';
import { BehaviorSubject, shareReplay } from 'rxjs';

/* Private types ---------------------------------------------------------------------------------*/

/* Public types ----------------------------------------------------------------------------------*/

@Injectable({
  providedIn: 'root'
})
export class QrScanService {

  /* Private properties --------------------------------------------------------------------------*/
  private readonly qrResultSubject$ = new BehaviorSubject<ScanResult | null>(null);

  /* Public properties ---------------------------------------------------------------------------*/
  public readonly qrResult$ = this.qrResultSubject$.asObservable().pipe(shareReplay({bufferSize: 1, refCount: true}));

  /* Constructor ---------------------------------------------------------------------------------*/

  constructor() {
  }

  /* Private methods -----------------------------------------------------------------------------*/

  /* Protected methods ---------------------------------------------------------------------------*/
  
  /* Public methods ------------------------------------------------------------------------------*/
  public async scanQR(): Promise<void> {
    try {
      const result = await CapacitorBarcodeScanner.scanBarcode({
        hint: CapacitorBarcodeScannerTypeHint.CODE_128
      });

      this.qrResultSubject$.next({
        success: true,
        text: result.ScanResult,
        format: "QR_CODE"
      });

    } catch (error) {
      this.qrResultSubject$.next({
        success: false,
        error
      });
    }
  }

}

/* END OF FILE ************************************************************************************/