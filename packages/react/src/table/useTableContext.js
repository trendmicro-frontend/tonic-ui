import { useContext } from 'react';
import { TableContext } from './context';

const useTableContext = () => {
  const context = useContext(TableContext);
  return context;
};

export default useTableContext;
