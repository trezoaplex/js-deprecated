console.log(trezoaWeb3);
console.log(trezoaplex);

const { PublicKey } = trezoaWeb3;
const { programs, Connection } = trezoaplex;
const { Metadata } = programs.metadata;

const metadataPubkey = new PublicKey('CZkFeERacU42qjApPyjamS13fNtz7y1wYLu5jyLpN1WL');
const connection = new Connection('devnet');
const btn = document.getElementById('metadata');

const run = async () => {
  btn.addEventListener('click', async () => {
    const metadata = await Metadata.load(connection, metadataPubkey);
    console.log(metadata);
  });
};

run();
