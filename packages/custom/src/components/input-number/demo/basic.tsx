/**
 * title: 基本
 * description: 数字输入框。
 */

import React from 'react';
import type { InputNumberProps } from '@mui/react';
import { InputNumber } from '@mui/react';

const onChange: InputNumberProps['onChange'] = (value) => {
  console.log('changed', value);
};

const App: React.FC = () => <InputNumber min={1} max={10} defaultValue={3} onChange={onChange} />;

export default App;
