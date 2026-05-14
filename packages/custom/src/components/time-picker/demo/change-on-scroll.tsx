/**
 * title: 滚动即改变
 * description: 通过 `changeOnScroll` 与 `needConfirm` 使其滚动时改变数值。
 */

import React from 'react';
import type { TimePickerProps } from '@mui/react';
import { TimePicker } from '@mui/react';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

const onChange: TimePickerProps['onChange'] = (time, timeString) => {
  console.log(time, timeString);
};

const App: React.FC = () => <TimePicker onChange={onChange} changeOnScroll needConfirm={false} />;

export default App;
