
import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root',
})
export class StorageService {

  /* Private properties --------------------------------------------------------------------------*/

  private readonly prefix = 'mimizang_';

  private storageInstance: Storage | null = null;

  private readonly cache = new Map<string, unknown>();

  /* Constructor ---------------------------------------------------------------------------------*/

  constructor(
    private readonly storage: Storage,
  ) {
    void this.init();
  }

  /* Private methods -----------------------------------------------------------------------------*/

  private async init(): Promise<void> {
    if (!this.storageInstance) {
      this.storageInstance = await this.storage.create();
    }
  }

  private async ready(): Promise<void> {
    if (!this.storageInstance) {
      await this.init();
    }
  }

  private getStorageKey(key: string): string {
    return `${this.prefix}${key}`;
  }

  /* Public methods ------------------------------------------------------------------------------*/

  public async setItem<T>(key: string, value: T): Promise<void> {
    await this.ready();

    this.cache.set(key, value);

    await this.storageInstance!.set(this.getStorageKey(key), value);
  }

  public async getItem<T>(key: string): Promise<T | null> {

    if (this.cache.has(key)) {
      return this.cache.get(key) as T;
    }

    await this.ready();

    const value = await this.storageInstance!.get(this.getStorageKey(key));

    this.cache.set(key, value);

    return value as T | null;
  }

  public async updateItem<T extends object>(
    key: string,
    value: Partial<T>,
  ): Promise<void> {

    const current = (await this.getItem<T>(key)) ?? {} as T;

    const updated = {
      ...current,
      ...value,
    };

    await this.setItem(key, updated);
  }

  public async hasItem(key: string): Promise<boolean> {

    const value = await this.getItem(key);

    return value !== null && value !== undefined;
  }

  public async removeItem(key: string): Promise<void> {

    this.cache.delete(key);

    await this.ready();

    await this.storageInstance!.remove(this.getStorageKey(key));
  }

  public async clear(): Promise<void> {

    this.cache.clear();

    await this.ready();

    await this.storageInstance!.clear();
  }

}

/* END OF FILE ************************************************************************************/