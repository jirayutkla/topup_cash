import { test, expect, NokCashPage, SlipSelectorModal, HistoryPage } from './fixtures';
import { recordTopup, getLatestTransaction, getLatestNotification } from '../utils/apiClient';

test.describe('NokCash - Top-up success', () => {
  test('TC_NokCash_001: Verify top-up cash success when amount is correctly (+105)', async ({ page }) => {
    const nok = new NokCashPage(page);
    const slip = new SlipSelectorModal(page);
    const history = new HistoryPage(page);

    await nok.goto();

    await nok.quickTopupPlus105(1);
    await nok.pressPay();
    await nok.openSlipSelector();
    await slip.uploadSlip('data/slips/valid_105.png');
    await nok.confirmPayment();

    // ---- MOCK: push a success transaction + LINE notification ----
    await recordTopup({ user: 'demo_user', amount: 105, status: 'SUCCESS' });

    await history.gotoSuccess();
    await history.expectLatestAmount(/105\.00|฿105\.00|105 บาท/);

    await nok.openWalletIcon();
    await history.gotoSuccess();

    // Verify via mock LINE
    const notif = await getLatestNotification({ user: 'demo_user', channel: 'line' });
    expect(notif.message).toContain('สำเร็จ');

    // Verify via mock DB
    const txn = await getLatestTransaction({ user: 'demo_user' });
    expect(txn.status).toBe('SUCCESS');
    expect(txn.amount).toBe(105);
  });
});
