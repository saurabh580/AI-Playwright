export const jiraTicket = {
  key: 'QA-124',
  title: 'WalletConnect - Reconnect after disconnect',
  acceptanceCriteria: [
    'After disconnect, Connect button shows again',
    'Clicking Connect shows WalletConnect modal',
    'Selecting WalletConnect connects within 5s',
    'Address shows correctly after reconnect',
    'No stale session / old address shown',
  ],
};

export const web3Wallet = {
  address: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
  pendingTx: { hash: '0xabc123', status: 'pending', amount: '0.5 ETH' },
};