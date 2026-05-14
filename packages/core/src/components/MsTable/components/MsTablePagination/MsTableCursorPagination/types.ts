import type { PaginationProps } from '@mui/react';
import type { NamePath } from '@mui/react/lib/esm/components/form';

export type MsTableCursorPaginationProps<D> = Omit<PaginationProps, 'onChange'> & {
  pageStart?: string;
  pageType?: 'prev' | 'next';
  dataSource?: D[];
  pageStartKey?: NamePath;
  hasPrev?: boolean;
  hasNext?: boolean;
  onChange?: (
    page?: number,
    pageSize?: number,
    pageStart?: string,
    pageType?: 'prev' | 'next',
  ) => void;
};
