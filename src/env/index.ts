import { getEnvSafely } from './config';

/**
 * For server-used only
 */
const NODE_ENV = getEnvSafely('NODE_ENV'); // Assuming NODE_ENV is used to determine environment mode

const env = {
  NODE_ENV,
};

export default env;
