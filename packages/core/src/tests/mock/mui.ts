import { jest } from '@jest/globals';
import type React from 'react';

jest.mock('@mui/react', () => {
  const antdReactMock: any = jest.requireActual('@mui/react');
  return {
    ...antdReactMock,
    Drawer: (p: { children?: React.ReactNode }) => p.children,
    Row: (p: { children?: React.ReactNode }) => p.children,
    Col: (p: { children?: React.ReactNode }) => p.children,
    Autocomplete: () => 'Autocomplete',
  };
});
