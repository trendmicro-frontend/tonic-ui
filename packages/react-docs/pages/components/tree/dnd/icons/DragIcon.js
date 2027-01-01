const DragIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={8} height={16} fill="currentColor" {...props}>
    <circle cx={2} cy={2} r={1} />
    <circle cx={2} cy={6} r={1} />
    <circle cx={2} cy={10} r={1} />
    <circle cx={2} cy={14} r={1} />
    <circle cx={6} cy={2} r={1} />
    <circle cx={6} cy={6} r={1} />
    <circle cx={6} cy={10} r={1} />
    <circle cx={6} cy={14} r={1} />
  </svg>
);

export default DragIcon;
