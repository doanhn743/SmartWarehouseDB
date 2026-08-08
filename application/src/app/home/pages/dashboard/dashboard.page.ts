import { Component, OnInit, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

/** Components */
import { QrScan } from 'src/app/components/qr-scan/qr-scan';
/** Service */
import { LoggingService } from 'src/app/components/common/services/logging.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BehaviorSubject, firstValueFrom, shareReplay, tap } from 'rxjs';
import { QrScanService } from 'src/app/components/qr-scan/qr-scan.service';

import { ScanResult } from 'src/app/components/qr-scan/qr-scan.model';
import {
  IonButton,
  IonItem,
  IonInput,
  LoadingController,
} from '@ionic/angular/standalone';
import { SignService } from '../../../db/sign.service';
import { ProductService } from 'src/app/db/product.service';
import { InventoryService } from 'src/app/db/inventory.service';
import { Router } from '@angular/router';

/* Private types ---------------------------------------------------------------------------------*/
interface Product {
  id: string;
  sku?: string;
  name: string;
  qty?: number;
  position?: string;
}

/* Public types ----------------------------------------------------------------------------------*/

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [
    IonInput,
    IonButton,
    CommonModule,
    FormsModule,
    QrScan,
    FormsModule,
  ],
})
export class DashboardPage implements OnInit {
  /* Private properties --------------------------------------------------------------------------*/
  private readonly TAG = DashboardPage.name;
  private readonly qrScanDataSubject$ = new BehaviorSubject<Product | null>(
    null,
  );

  /* Public properties ---------------------------------------------------------------------------*/
  public readonly qrScanData$ = this.qrScanDataSubject$
    .asObservable()
    .pipe(shareReplay({ bufferSize: 1, refCount: true }));
  protected editableProduct: Product = {
    id: '',
    name: '',
    position: '',
    qty: 0,
  };

  /* Public references ---------------------------------------------------------------------------*/

  /* Constructor ---------------------------------------------------------------------------------*/
  constructor(
    private readonly logger: LoggingService,
    private readonly destroyRef: DestroyRef,
    private readonly loadingController: LoadingController,
    private readonly qrScanService: QrScanService,
    private router: Router,
    public signService: SignService,
    private readonly productService: ProductService,
    private readonly inventoryService: InventoryService
  ) { }

  /* Lifecycle hooks -----------------------------------------------------------------------------*/
  async ngOnInit() {
    this.logger.info(this.TAG, 'Init ...');

    const loading = await this.loadingController.create({
      message: '',
      spinner: 'crescent',
      backdropDismiss: false,
    });

    this.qrScanService.qrResult$
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        tap(async qrData => {

          if (!qrData) {
            return;
          }

          const qr = JSON.parse(qrData.text!);

          console.log("BARCODE : ", qr.barcode);
          const response = await firstValueFrom(
            this.productService.getByBarcode(qr.barcode)
          );

          console.log("Response : ", String(response));

          const rep = await firstValueFrom(
            this.inventoryService.getByProductId(Number(response.data[0].id))
          );

          console.log("Inventory : ", rep.data[0]);

          if (rep.data.length === 0) {
            alert('Không tìm thấy vị trí sản phẩm');
            return;
          }

          const currentProduct = this.qrScanDataSubject$.value;
          this.qrScanDataSubject$.next({
            ...currentProduct,
            id: response.data[0].id,
            name: response.data[0].name,
            sku: response.data[0].sku,
            qty: rep.data[0].quantity,
            position: rep.data[0].bin_code
          })

          this.editableProduct = {
            id: response.data[0].id,
            name: response.data[0].name,
            sku: response.data[0].sku,
            qty: rep.data[0].quantity,
            position: rep.data[0].bin_code
          };

        })
      )
      .subscribe();

    this.signService.user$.pipe(
      takeUntilDestroyed(this.destroyRef),
      tap(async user => {
        console.log("User : ", user);
        await loading.dismiss();
      })
    ).subscribe()
  }

  /* Event handlers ------------------------------------------------------------------------------*/

  /* Private methods -----------------------------------------------------------------------------*/

  /* Public methods ------------------------------------------------------------------------------*/
  public async onUpdate(): Promise<void> {
    const loading = await this.loadingController.create({
      message: 'Updating inventory...',
      spinner: 'crescent',
      backdropDismiss: false,
    });

    await loading.present();

    try {
      await firstValueFrom(
        this.inventoryService.updateInventory(
          Number(this.editableProduct.id),
          {
            name: this.editableProduct.name,
            bin_code: this.editableProduct.position || '',
            quantity: this.editableProduct.qty || 0
          }
        )
      );
    } catch (error) {
      console.error('Error updating inventory:', error);
      alert('Failed to update inventory. Please try again.');
    } finally {
      await loading.dismiss();
    }
  }

  public onBack() {
    this.qrScanDataSubject$.next(null);
  }

  public onLogout() {
    this.router.navigate(['/home', 'sign']);
  }
}

/* END OF FILE ************************************************************************************/
