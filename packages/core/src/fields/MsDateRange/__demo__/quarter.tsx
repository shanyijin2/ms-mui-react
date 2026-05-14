/**
 * title: 季度
 * description:
 */
import { MsField } from '@mui/react-pro';

export default () => {
  return <MsField valueType="dateRange" fieldProps={{ picker: 'quarter' }} />;
};
