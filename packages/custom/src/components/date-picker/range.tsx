import React from 'react';
import type { TimeRangePickerProps } from 'antd';
import type { PickerRef, RangePickerProps } from '@rc-component/picker';
import { DatePicker as AntdDatePicker } from 'antd';
import { useStyles } from './style';

const InternalRangePicker = React.forwardRef<PickerRef, RangePickerProps<any>>((props, ref) => {
  const { classNames, ...restProps } = props;
  const { styles } = useStyles();

  return (
    // @ts-ignore Antd 本身语法兼容性问题
    <AntdDatePicker.RangePicker
      ref={ref}
      // @ts-ignore Antd 本身语法兼容性问题
      classNames={{ ...(styles as TimeRangePickerProps['classNames']), ...classNames }}
      variant="filled"
      {...restProps}
    />
  );
}) as unknown as typeof AntdDatePicker.RangePicker;

export default InternalRangePicker;
