import type { MsFieldBaseProps } from '@mui/react-pro/components/MsField/types';
import type { InputNumberProps } from '@mui/react';
import type { InputFocusOptions } from '@mui/react/lib/esm/components/input';

export type MsInputNumberProps = MsFieldBaseProps<
  InputNumberProps & { onSearch?: (value: number) => void }
>;
export interface InputNumberRef extends HTMLInputElement {
  focus: (options?: InputFocusOptions) => void;
  blur: () => void;
  nativeElement: HTMLElement;
}

export type MsInputNumberRef = InputNumberRef;
