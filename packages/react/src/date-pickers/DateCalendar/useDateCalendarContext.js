import { useContext } from 'react';
import { DateCalendarContext } from './context';

const useDateCalendarContext = () => {
  const context = useContext(DateCalendarContext);
  return context;
};

export default useDateCalendarContext;
