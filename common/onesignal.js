const OneSignal = require('@onesignal/node-onesignal');

const configuration = OneSignal.createConfiguration({
  userKey: 'Y2NmYThmMGQtNzQ0OS00YzQwLWI2MzUtMWY1YmU2Y2EzMTlm',
  appKey: 'fca2f632-bb6c-4bc6-a581-e27dbf67bd02',
});

const client = new OneSignal.DefaultApi(configuration);

module.exports = client