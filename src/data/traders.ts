export interface Trader {
  username: string
  displayName: string
  polymarketUrl: string
  twitterUrl?: string
  walletAddress: string
  note?: string
}

export const traders: Trader[] = [
  {
    username: 'Car',
    displayName: 'Car',
    polymarketUrl: 'https://polymarket.com/@Car',
    twitterUrl: 'https://x.com/predictfolio',
    walletAddress: '0x7c3db723f1d4d8cb9c550095203b686cb11e5c6b',
    note: 'PredictFolio 创始人',
  },
]
