import { useContext } from 'react';
import { AlertContext } from './context';

const useAlertContext = () => {
  const context = useContext(AlertContext);
  return context;
};

export default useAlertContext;
