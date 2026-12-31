import { useContext } from 'react';
import { TooltipContext } from './context';

const useTooltipContext = () => {
  const context = useContext(TooltipContext);
  return context;
};

export default useTooltipContext;
