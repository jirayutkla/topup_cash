import { Page, Locator, expect } from '@playwright/test';

export class HistoryPage {
  readonly page: Page;
  readonly myPaymentsLink: Locator;
  readonly tabSuccess: Locator;
  readonly tabFailed: Locator;
  readonly firstRowAmount: Locator;
  readonly firstRowStatus: Locator;

  constructor(page: Page) {
    this.page = page;
    this.myPaymentsLink = page.getByRole('link', { name: /ค่าชำระของฉัน/i });
    this.tabSuccess = page.getByRole('tab', { name: /สำเร็จ|success/i });
    this.tabFailed = page.getByRole('tab', { name: /ไม่สำเร็จ|failed/i });
    this.firstRowAmount = page.getByTestId('history-row-0-amount');
    this.firstRowStatus = page.getByTestId('history-row-0-status');
  }

  async gotoSuccess() {
    await this.myPaymentsLink.click();
    await this.tabSuccess.click();
    await expect(this.firstRowStatus).toContainText(/สำเร็จ|success/i);
  }

  async gotoFailed() {
    await this.myPaymentsLink.click();
    await this.tabFailed.click();
    await expect(this.firstRowStatus).toContainText(/ไม่สำเร็จ|failed/i);
  }

  async expectLatestAmount(value: string | RegExp) {
    await expect(this.firstRowAmount).toContainText(value);
  }
}
