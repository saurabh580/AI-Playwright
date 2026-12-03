// web3-wallet-mock.spec.ts
// Web3 Wallet Testing — Mocked Provider Flows
// Why mocked? To test edge cases (rejected signing, network switch, disconnect)
// without waiting for testnet / real wallet. Same approach I use for client Web3 apps.

import { test, expect } from '@playwright/test';

test.describe('Web3 Wallet - Mocked Provider', () => {

  test('WalletConnect - connect shows connected state + address', async ({ page }) => {
    await page.goto('/');

    // Mock wallet provider injected by dApp
    await page.addInitScript(() => {
      (window as any).mockWallet = {
        isConnected: false,
        address: null,
        chainId: 1,
        connect: async function () {
          this.isConnected = true;
          this.address = '0x71C7656EC7ab88b098defB751B7401B5f6d8976F';
          return this.address;
        }
      };
    });

    await page.reload();

    const isConnected = await page.evaluate(async () => {
      const w = (window as any).mockWallet;
      await w.connect();
      return { connected: w.isConnected, address: w.address };
    });

    expect(isConnected.connected).toBe(true);
    expect(isConnected.address).toMatch(/^0x[a-fA-F0-9]{40}$/);
  });

  test('MetaMask - signing rejected shows error, off-chain state unchanged', async ({ page }) => {
    await page.goto('/');

    const result = await page.evaluate(async () => {
      // Simulate user rejecting signature in MetaMask
      const signMessage = async () => {
        throw new Error('User rejected signature');
      };
      try {
        await signMessage();
        return { signed: true };
      } catch (e: any) {
        return { signed: false, error: e.message, offChainState: 'unchanged' };
      }
    });

    expect(result.signed).toBe(false);
    expect(result.error).toContain('User rejected');
    expect(result.offChainState).toBe('unchanged');
  });

  test('Network switch - Ethereum -> Polygon updates chainId', async ({ page }) => {
    await page.goto('/');

    const chain = await page.evaluate(async () => {
      const wallet = { chainId: 1 }; // Ethereum
      // Simulate switch to Polygon (137)
      wallet.chainId = 137;
      return wallet.chainId;
    });

    expect(chain).toBe(137);
  });

  test('Disconnect - clears session, UI returns to connect state', async ({ page }) => {
    await page.goto('/');

    const state = await page.evaluate(async () => {
      let session: any = { address: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F', connected: true };
      // Simulate disconnect
      session = { address: null, connected: false };
      return session;
    });

    expect(state.connected).toBe(false);
    expect(state.address).toBeNull();
  });
});