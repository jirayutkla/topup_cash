import { Page, Locator, expect } from '@playwright/test';

export class NokCashPage {
  readonly page: Page;
  readonly quickTopupBtn105: Locator;
  readonly payBtn: Locator;
  readonly nextBtn: Locator;
  readonly confirmPaymentBtn: Locator;
  readonly topupAmountIcon: Locator;
  readonly walletIcon: Locator;

  constructor(page: Page) {
    this.page = page;
    this.quickTopupBtn105 = page.getByRole('button', { name: /topup \+105|เติมเงิน\s*\+105/i });
    this.payBtn = page.getByRole('button', { name: /ชำระเงิน|pay/i });
    this.nextBtn = page.getByRole('button', { name: /แนบสลิป|next|ถัดไป/i });
    this.confirmPaymentBtn = page.getByRole('button', { name: /ยืนยันการชำระ|confirm/i });
    this.topupAmountIcon = page.getByTestId('icon-topup-amount');
    this.walletIcon = page.getByTestId('icon-wallet');
  }

  async goto() {
    await this.page.goto('/nokcash');
    await expect(this.page).toHaveTitle(/NokCash/i);
  }

  async quickTopupPlus105(times = 1) {
    for (let i = 0; i < times; i++) {
      await this.quickTopupBtn105.click();
    }
  }

  async pressPay() { await this.payBtn.click(); }
  async openSlipSelector() { await this.nextBtn.click(); }
  async confirmPayment() { await this.confirmPaymentBtn.click(); }

  async expectAmountOnIcon(amountText: string | RegExp) {
    await expect(this.topupAmountIcon).toContainText(amountText);
  }

  async openWalletIcon() { await this.walletIcon.click(); }
}
