import { defineConfig } from 'father';
import path from 'path';

// more father 4 config: https://github.com/umijs/father-next/blob/master/docs/config.md
export default defineConfig({
  esm: {
    output: 'lib/esm',
    ignores: ['src/**/__demo__/**', 'src/__docs__/**'],
  },
  // 源码编译/转换处理
  alias: {
    '@mui/react': path.join(__dirname, 'src'),
    '@mui/react/components': path.join(__dirname, 'src/components'),
    '@mui/react/hooks': path.join(__dirname, 'src/hooks'),
  },
});
