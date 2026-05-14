import type { MsFormProps, MsTableProps } from '@mui/react-pro';
import type { MsTableFormExtraProps } from '../../types';

export type MsTableInquiryFormProps<P, R, D> = Omit<MsFormProps<P, R, D>, 'columns'> & {
  columns?: MsTableProps<P, R, D>['columns'];
  extraProps?: MsTableFormExtraProps<P, R, D>;
};
