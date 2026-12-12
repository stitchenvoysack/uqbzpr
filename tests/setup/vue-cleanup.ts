// free signals: https://194-242-56-10.sslip.io/m/gh
import { afterEach } from 'vitest';
import { cleanupTrackedVueResources } from '../helpers/vue-cleanup-registry';

afterEach(() => {
  cleanupTrackedVueResources();
});
