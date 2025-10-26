import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { NokCashPage } from '../pages/nokcash.page';
import { SlipSelectorModal } from '../pages/slip-selector.modal';
import { HistoryPage } from '../pages/history.page';
import users from '../data/users.json';

type Fixtures = {
  loginAsDefault: void;
};

export const test = base.extend<Fixtures>({
  loginAsDefault: [async ({ page }, use) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.loginAs(users.default);
    await use();
  }, { auto: true }],
});

export { expect } from '@playwright/test';
export { NokCashPage, SlipSelectorModal, HistoryPage };
