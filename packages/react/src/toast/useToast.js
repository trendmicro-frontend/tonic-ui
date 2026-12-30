import { useContext } from 'react';
import { ToastContext } from './context';

/**
 * Read the nearest Toast.
 * @returns {import('./context').ToastContextValue | undefined}
 */
const useToast = () => useContext(ToastContext);

export default useToast;
