/**
 * title: 基本使用
 */

import { MsCopy } from '@mui/react-pro';
import { Button } from '@mui/react';

export default () => {
  return (
    <MsCopy text="abcdefg">
      <Button>点击复制</Button>
    </MsCopy>
  );
};
