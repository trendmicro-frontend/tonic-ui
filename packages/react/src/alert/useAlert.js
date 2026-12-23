import { useContext } from 'react';
import { AlertContext } from './context';

/**
 * Read the nearest Alert.
 * @returns {import('./context').AlertContextValue | undefined}
 */
const useAlert = () => useContext(AlertContext);

export default useAlert;
