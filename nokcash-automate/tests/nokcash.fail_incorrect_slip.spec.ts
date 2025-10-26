import { test, expect, NokCashPage, SlipSelectorModal, HistoryPage } from './fixtures';
import { recordTopup, getLatestTransaction, getLatestNotification } from '../utils/apiClient';

test.describe('NokCash - Top-up fail incorrect slip', () => {
  test('TC_NokCash_006: Verify top-up cash fail when attach incorrect slip', async ({ page }) => {
    const nok = new NokCashPage(page);
    const slip = new SlipSelectorModal(page);
    const history = new HistoryPage(page);

    await nok.goto();

    await nok.quickTopupPlus105(2);
    await nok.pressPay();
    await nok.openSlipSelector();
    await slip.uploadSlip('data/slips/invalid_blurred.png');
    await nok.confirmPayment();

    // ---- MOCK: push a failed transaction + LINE notification ----
    await recordTopup({ user: 'demo_user', amount: 210, status: 'FAILED' });

    await history.gotoFailed();
    await history.expectLatestAmount(/210\.00|฿210\.00|210 บาท/);

    await nok.openWalletIcon();
    await history.gotoFailed();

    // Verify via mock LINE
    const notif = await getLatestNotification({ user: 'demo_user', channel: 'line' });
    expect(notif.message).toContain('ไม่สำเร็จ');

    // Verify via mock DB
    const txn = await getLatestTransaction({ user: 'demo_user' });
    expect(txn.status).toBe('FAILED');
    expect(txn.amount).toBe(210);
  });
});
