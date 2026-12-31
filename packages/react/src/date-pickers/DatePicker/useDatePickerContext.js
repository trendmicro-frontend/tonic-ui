import { useContext } from 'react';
import { DatePickerContext } from './context';

const useDatePickerContext = () => {
  const context = useContext(DatePickerContext);
  return context;
};

export default useDatePickerContext;
