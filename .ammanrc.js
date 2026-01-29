// @ts-check
'use strict';
const { tmpdir } = require('os');
const path = require('path');
const { LOCALHOST, tmpLedgerDir } = require('@trezoaplex-foundation/amman');

const isLocal = process.env.LOCAL_TPL === '1';

const localDeployDir = isLocal ?
  path.resolve(process.cwd(), '../trezoaplex-program-library', 'target', 'deploy') :
  path.join(tmpdir(), 'test', 'rust', 'target', 'deploy');

const programIds = {
  metadata: 'metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s',
  vault: 'vau1zxA2LbssAUEF7Gpw91zMM1LvXrvpzJtmZ58rPsn',
  auction: 'auctxRXPeJoc4817jDhf4HbjnhEcr1cCXenosMhK5R8',
  trezoaplex: 'p1exdMJcjVao65QdewkaZRUnU6VPSXhus9n2GzWfh98',
};

function localDeployPath(programName) {
  return path.join(localDeployDir, `${programName}.so`);
}
const programs = [
  {
    programId: programIds.metadata,
    deployPath: localDeployPath('tpl_token_metadata'),
  },
  {
    programId: programIds.vault,
    deployPath: localDeployPath('tpl_token_vault'),
  },
  { programId: programIds.auction, deployPath: localDeployPath('tpl_auction') },
  {
    programId: programIds.trezoaplex,
    deployPath: localDeployPath('tpl_metaplex'),
  },
];

const validator = {
  killRunningValidators: true,
  programs,
  jsonRpcUrl: LOCALHOST,
  websocketUrl: '',
  commitment: 'confirmed',
  ledgerDir: tmpLedgerDir(),
  resetLedger: true,
  verifyFees: false,
};

module.exports = {
  validator,
};
