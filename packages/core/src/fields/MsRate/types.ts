import type { RateProps } from '@mui/react';
import type { Ref } from 'react';
import type { MsFieldBaseProps } from '../../components/MsField/types';

export type MsRateProps = MsFieldBaseProps<RateProps>;

export type MsRateRef = Ref<{
  focus: () => void;
  blur: () => void;
}>;
