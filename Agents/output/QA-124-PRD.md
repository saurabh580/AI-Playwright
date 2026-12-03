# PRD — QA-124

## Feature Summary
Wallet reconnect after disconnect.

## User Flow
Disconnect → Connect button shows → Click Connect → WalletConnect modal → Select → Connected → Address shows

## Edge Cases
- Network switch during reconnect
- User rejects signing
- Pending tx during disconnect

## Risks
- Stale session shows old address
- UI stuck on pending

## Test Scope
- Happy: Reconnect success
- Edge: Network switch, delayed confirmation
- Negative: Reject signing, disconnect mid-pending
- Regression: Reconnect after disconnect

Human Review: REQUIRED