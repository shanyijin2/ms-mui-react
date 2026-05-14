import type { MsFieldBasePropsWithRequest } from '@mui/react-pro/components/MsField/types';
import type { AutoCompleteProps as AntAutoCompleteProps } from '@mui/react';
import type { Ref } from 'react';

type AutoCompleteProps = AntAutoCompleteProps & { loading?: boolean };

export type MsAutoCompleteProps = MsFieldBasePropsWithRequest<AutoCompleteProps>;

export type MsAutoCompleteRef = Ref<HTMLDivElement>;
