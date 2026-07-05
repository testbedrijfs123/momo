import { createClient } from '@base44/sdk';
import { appParams } from '@/lib/app-params';

const { appId, token, functionsVersion, appBaseUrl } = appParams;

const createEntityMethods = () => ({
  list: async () => [],
  filter: async () => [],
  create: async (/** @type {unknown} */ payload) => payload,
  get: async () => null,
  update: async (/** @type {unknown} */ payload) => payload,
  delete: async () => null,
});

const createFallbackClient = () => ({
  auth: {
    me: async () => null,
    logout: () => {},
    redirectToLogin: () => {},
    loginViaEmailPassword: async () => {
      throw new Error('Authentication is not configured for this environment.');
    },
    loginWithProvider: () => {
      throw new Error('Authentication is not configured for this environment.');
    },
    register: async () => {
      throw new Error('Registration is not configured for this environment.');
    },
    verifyOtp: async () => {
      throw new Error('OTP verification is not configured for this environment.');
    },
    setToken: () => {},
    resendOtp: async () => {
      throw new Error('OTP resend is not configured for this environment.');
    },
    resetPasswordRequest: async () => {
      throw new Error('Password reset is not configured for this environment.');
    },
    resetPassword: async () => {
      throw new Error('Password reset is not configured for this environment.');
    },
  },
  entities: new Proxy({}, {
    get: (_, entityName) => {
      if (typeof entityName !== 'string') return createEntityMethods();
      return createEntityMethods();
    },
  }),
});

export const base44 = appId
  ? createClient({
      appId,
      token,
      functionsVersion,
      serverUrl: '',
      requiresAuth: false,
      appBaseUrl,
    })
  : createFallbackClient();
