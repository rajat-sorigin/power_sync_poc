import { PowerSyncDatabase } from '@powersync/react-native';
import { AppSchema } from './AppSchema';
import { OPSqliteOpenFactory } from '@powersync/op-sqlite';
import { BackendConnector } from './Connector';

export const powersync = new PowerSyncDatabase({
  schema: AppSchema,
  database: new OPSqliteOpenFactory({
    dbFilename: 'powersync.db'
  })
});

export const setupPowerSync = async () => {
  const connector = new BackendConnector();
  await powersync.connect(connector);
}; 