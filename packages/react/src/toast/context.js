import { createContext } from 'react';

/**
 * @typedef {'none' | 'success' | 'info' | 'warning' | 'error'} ToastStatus
 *
 * @typedef {Object} ToastContextValue
 * @property {ToastStatus} status - The message status.
 * @property {(() => void) | undefined} onClose - The close callback.
 */

const ToastContext = createContext();
const ToastManagerContext = createContext();

export {
  ToastContext,
  ToastManagerContext,
};
