import { useContext } from 'react';
import { TagContext } from './context';

const useTagContext = () => {
  const context = useContext(TagContext);
  return context;
};

export default useTagContext;
