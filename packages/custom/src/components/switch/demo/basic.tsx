/**
 * title: 基本
 * description: 最简单的用法。
 */

import React from 'react';
import { Switch } from '@mui/react';

const onChange = (checked: boolean) => {
  console.log(`switch to ${checked}`);
};

const App: React.FC = () => <Switch defaultChecked onChange={onChange} />;

export default App;
