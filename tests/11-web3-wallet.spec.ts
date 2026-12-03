import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.setContent(`
    <html><body>
      <button id="connectBtn">Connect Wallet</button>
      <div id="status">Disconnected</div>
      <div id="address"></div>
      <button id="signBtn" disabled>Sign Message</button>
      <div id="txStatus"></div>
      <button id="disconnectBtn" style="display:none">Disconnect</button>
      <script>
        let wallet = { connected: false, address: null, pendingTx: null };
        document.getElementById('connectBtn').onclick = () => {
          wallet.connected = true;
          wallet.address = '0x71C7656EC7ab88b098defB751B7401B5f6d8976F';
          document.getElementById('status').textContent = 'Connected';
          document.getElementById('address').textContent = wallet.address;
          document.getElementById('signBtn').disabled = false;
          document.getElementById('disconnectBtn').style.display = 'block';
          document.getElementById('connectBtn').style.display = 'none';
        };
        document.getElementById('signBtn').onclick = () => {
          wallet.pendingTx = { hash: '0xabc123', status: 'pending' };
          document.getElementById('txStatus').textContent = 'Transaction pending...';
        };
        document.getElementById('disconnectBtn').onclick = () => {
          if (wallet.pendingTx && wallet.pendingTx.status === 'pending') {
            document.getElementById('txStatus').textContent = 'Transaction interrupted';
            wallet.pendingTx = null;
          }
          wallet.connected = false; wallet.address = null;
          document.getElementById('status').textContent = 'Disconnected';
          document.getElementById('address').textContent = '';
          document.getElementById('connectBtn').style.display = 'block';
          document.getElementById('disconnectBtn').style.display = 'none';
        };
      </script>
    </body></html>
  `);
});

test('Web3: Connect via UI shows address', async ({ page }) => {
  await page.locator('#connectBtn').click();
  await expect(page.locator('#status')).toHaveText('Connected');
  await expect(page.locator('#address')).toHaveText('0x71C7656EC7ab88b098defB751B7401B5f6d8976F');
});

test('Web3: Disconnect during pending shows interrupted, clears state', async ({ page }) => {
  await page.locator('#connectBtn').click();
  await page.locator('#signBtn').click();
  await expect(page.locator('#txStatus')).toHaveText('Transaction pending...');
  await page.locator('#disconnectBtn').click();
  await expect(page.locator('#txStatus')).toHaveText('Transaction interrupted');
  await expect(page.locator('#status')).toHaveText('Disconnected');
  await expect(page.locator('#address')).toHaveText('');
});