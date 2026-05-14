import type { MsTableProps } from '@mui/react-pro';
import type { MsSearchFormProps } from '@mui/react-pro/components/MsForm/forms/MsSearchForm/types';
import type { MsTableFormExtraProps } from '../../types';

export type MsTableSearchFormProps<P, R, D> = Omit<MsSearchFormProps<P, R, D>, 'columns'> & {
  columns?: MsTableProps<P, R, D>['columns'];
  extraProps?: MsTableFormExtraProps<P, R, D>;
};
