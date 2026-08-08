import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GLOBAL_IP } from './db.cfg';
import { SignService } from './sign.service';

export interface Inventory {
  id: number;
  product_id: number;
  sku: string;
  barcode: string;
  name: string;
  bin_code: string;
  quantity: number;
  last_updated: string;
}

@Injectable({
  providedIn: 'root'
})
export class InventoryService {

  private readonly API = `${GLOBAL_IP}/inventory`;

  constructor(private readonly http: HttpClient, private readonly signService: SignService) { }

  /**
   * Lấy tồn kho theo Product ID
   * GET /inventories/:productId
   */
  getByProductId(productId: number): Observable<any> {

    const token = this.signService.getToken();
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.get(`${this.API}/${productId}`, { headers });
  }

  /**
   * Cập nhật tên, vị trí, số lượng
   * PUT /inventories/:productId
   */
  updateInventory(
    productId: number,
    data: {
      name: string;
      bin_code: string;
      quantity: number;
    }
  ): Observable<any> {
    const token = this.signService.getToken();
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.put(
      `${this.API}/${productId}`,
      data,
      { headers }
    );
  }
}
