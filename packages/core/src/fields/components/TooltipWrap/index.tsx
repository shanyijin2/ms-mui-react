import type { TooltipProps } from '@mui/react';
import { Tooltip } from '@mui/react';

const TooltipWrap = ({
  showTooltip,
  children,
  ...toolTipProps
}: TooltipProps & { showTooltip?: boolean }) => {
  if (showTooltip) {
    return <Tooltip {...toolTipProps}>{children}</Tooltip>;
  }

  return children;
};

export default TooltipWrap;
