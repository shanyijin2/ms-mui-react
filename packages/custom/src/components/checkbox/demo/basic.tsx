/**
 * title: 基本用法
 * description: 简单的 checkbox。
 */

import React from 'react';
import { Checkbox, Flex } from '@mui/react';
import type { CheckboxProps } from '@mui/react';

const onChange: CheckboxProps['onChange'] = (e) => {
  console.log(`checked = ${e.target.checked}`);
};

const App: React.FC = () => {
  return (
    <Flex>
      <Checkbox onChange={onChange}>Checkbox</Checkbox>
      <Checkbox onChange={onChange} defaultChecked>
        Checkbox
      </Checkbox>
    </Flex>
  );
};

export default App;
