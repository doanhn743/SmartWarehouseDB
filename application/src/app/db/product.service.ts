import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { GLOBAL_IP } from './db.cfg';
import { SignService } from './sign.service';

export interface Product {
    id: string;
    sku: string;
    barcode: number;
    name: string;
    unit: string;
    rop: number;
    safety_stock: number;
}

export interface ProductResponse {
    status: string;
    data: Product[];
}

@Injectable({
    providedIn: 'root'
})
export class ProductService {

    private readonly API = `${GLOBAL_IP}/products`;

    constructor(private http: HttpClient, private readonly signService: SignService) {
    }
        
    getByBarcode(barcode: string | number): Observable<ProductResponse> 
    {
        const token = this.signService.getToken();
        const headers = new HttpHeaders({
            Authorization: `Bearer ${token}`
        });

        return this.http.get<ProductResponse>(
            `${this.API}/barcode/${encodeURIComponent(String(barcode))}` ,
            { headers }
        )
    }
}