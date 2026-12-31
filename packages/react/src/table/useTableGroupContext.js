import { useContext } from 'react';
import { TableGroupContext } from './context';

const useTableGroupContext = () => {
  const context = useContext(TableGroupContext);
  return context;
};

export default useTableGroupContext;
