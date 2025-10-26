import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly submitBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.getByTestId('login-username');
    this.password = page.getByTestId('login-password');
    this.submitBtn = page.getByTestId('login-submit');
  }

  async goto() {
    await this.page.goto('/login');
  }

  async loginAs(user: { username: string; password: string }) {
    await this.username.fill(user.username);
    await this.password.fill(user.password);
    await this.submitBtn.click();
    await expect(this.page).toHaveURL(/dashboard|nokcash/);
  }
}
