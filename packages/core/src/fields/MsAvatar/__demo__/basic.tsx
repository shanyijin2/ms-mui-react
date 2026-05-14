/**
 * title: 基本使用
 * description:
 */
import { UserOutlined } from '@ant-design/icons';
import { MsField } from '@mui/react-pro';
import { Badge, Space } from '@mui/react';

export default () => {
  return (
    <>
      <Space>
        <MsField valueType="avatar" fieldProps={{ icon: <UserOutlined /> }} />
        <MsField valueType="avatar" fieldProps={{ icon: <UserOutlined />, shape: 'square' }} />
        <Badge count={1}>
          <MsField valueType="avatar" fieldProps={{ icon: <UserOutlined /> }} />
        </Badge>
      </Space>
    </>
  );
};
