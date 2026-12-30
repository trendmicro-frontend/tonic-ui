import { createContext } from 'react';

/**
 * @typedef {'banner' | 'surface' | 'subtle'} AlertVariant
 *
 * @typedef {'success' | 'info' | 'warning' | 'error' | 'promotion' | 'neutral'} AlertStatus
 *
 * @typedef {Object} AlertContextValue
 * @property {AlertVariant} variant - The surface treatment.
 * @property {AlertStatus} status - The message status.
 * @property {(() => void) | undefined} onClose - The close callback.
 */

const AlertContext = createContext();

export {
  AlertContext,
};
