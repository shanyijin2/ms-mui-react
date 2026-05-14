import { defineConfig } from 'father';
import path from 'path';

// more father 4 config: https://github.com/umijs/father-next/blob/master/docs/config.md
export default defineConfig({
  esm: {
    output: 'dist/esm',
    ignores: ['src/**/__demo__/**', 'src/__docs__/**'],
  },
  // 源码编译/转换处理
  alias: {
    '@mui/react-pro/components': path.join(__dirname, 'src/components'),
    '@mui/react-pro/hooks': path.join(__dirname, 'src/hooks'),
    '@mui/react-pro/locale': path.join(__dirname, 'src/locale'),
    '@mui/react-pro/utils': path.join(__dirname, 'src/utils'),
  },
});
