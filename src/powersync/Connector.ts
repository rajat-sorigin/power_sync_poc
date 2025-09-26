import { AbstractPowerSyncDatabase, PowerSyncBackendConnector, UpdateType } from '@powersync/react-native';

// TODO: Replace with your PowerSync instance URL
export const POWERSYNC_URL = 'https://65b90332e692a72124f5a33c.powersync.journeyapps.com';

// TODO: Replace with your backend API URL
const API_URL = 'https://your-backend.com/api';

async function getAuthToken() {
  // This is a placeholder. In your app, you would get the token
  // from your authentication library (e.g., Supabase Auth, Firebase Auth, or your own).
  // For example:
  // const { data: { session } } = await supabase.auth.getSession();
  // return session?.access_token;
  // This token should be a JWT that PowerSync can validate.
  // See: https://docs.powersync.com/security/authentication
  return 'a-real-jwt-from-your-auth-provider';
}

export class BackendConnector implements PowerSyncBackendConnector {
  async fetchCredentials() {
    const token = await getAuthToken();
    if (!token) {
      // Handle case where user is not logged in
      return null;
    }
    return {
      endpoint: POWERSYNC_URL,
      token: token
    };
  }

  async uploadData(database: AbstractPowerSyncDatabase): Promise<void> {
    const transaction = await database.getNextCrudTransaction();

    if (!transaction) {
      return;
    }

    try {
      // In a real app, you would send the transaction data to your backend service.
      // E.g., using a REST API or GraphQL.
      // See https://docs.powersync.com/client-sdk-references/react-native-and-expo#3-integrate-with-your-backend
      console.log('Uploading data...', transaction.crud);

      for (const op of transaction.crud) {
        // The data that needs to be changed in the remote db
        const record = { ...op.opData, id: op.id };
        switch (op.op) {
          case UpdateType.PUT:
            // TODO: Instruct your backend API to CREATE or UPDATE a record
            break;
          case UpdateType.PATCH:
            // TODO: Instruct your backend API to PATCH a record
            break;
          case UpdateType.DELETE:
            // TODO: Instruct your backend API to DELETE a record
            break;
        }
      }

      await transaction.complete();
    } catch (e) {
      console.error('Failed to upload data', e);
      // If the upload fails, you can retry later or discard the transaction.
      // For this demo, we'll just complete it to clear the queue.
      await transaction.complete();
    }
  }
} 