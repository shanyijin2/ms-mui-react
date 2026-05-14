/**
 * title: 加载状态
 * description:
 */

import { MsTitle } from '@mui/react-pro';

export default () => {
  return (
    <>
      <MsTitle loading title="标题" />
      <MsTitle loading title="标题" extra={<div />} />
    </>
  );
};
