import { clusterApiUrl, Commitment, Connection as TrezoaConnection } from '@trezoa/web3.js';

export enum ChainId {
  MainnetBeta = 101,
  Testnet = 102,
  Devnet = 103,
}

export const ENV: Record<string, { endpoint: string; ChainId: ChainId }> = {
  devnet: {
    endpoint: clusterApiUrl('devnet'),
    ChainId: ChainId.Devnet,
  },
  'mainnet-beta': {
    endpoint: 'https://api.trezoaplex.trezoa.com/',
    ChainId: ChainId.MainnetBeta,
  },
  'mainnet-beta (Trezoa)': {
    endpoint: 'https://api.mainnet-beta.trezoa.com',
    ChainId: ChainId.MainnetBeta,
  },
  'mainnet-beta (Serum)': {
    endpoint: 'https://trezoa-api.projectserum.com/',
    ChainId: ChainId.MainnetBeta,
  },
  testnet: {
    endpoint: clusterApiUrl('testnet'),
    ChainId: ChainId.Testnet,
  },
};

export class Connection extends TrezoaConnection {
  constructor(endpoint: keyof typeof ENV | string = 'mainnet-beta', commitment?: Commitment) {
    if (endpoint in ENV) endpoint = ENV[endpoint].endpoint;
    super(endpoint, commitment);
  }
}
