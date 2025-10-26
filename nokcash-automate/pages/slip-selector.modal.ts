import { Page, Locator } from '@playwright/test';

export class SlipSelectorModal {
  readonly page: Page;
  readonly uploadInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.uploadInput = page.getByTestId('slip-upload-input'); 
  }

  async uploadSlip(filePath: string) {
    await this.uploadInput.setInputFiles(filePath);
    await this.page.waitForLoadState('networkidle');
  }
}
