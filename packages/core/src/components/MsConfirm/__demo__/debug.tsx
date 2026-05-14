/**
 * title: 开发调试
 * debug: true
 */
import { MsConfirm } from '@mui/react-pro';
import { Button } from '@mui/react';

const sleep = (time = 2000) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve(''), time);
  });
};

const MyConfirm = MsConfirm.create(() => {
  const confirm = MsConfirm.useConfirm();

  return (
    <MsConfirm
      {...confirm.props}
      title="Do you Want to delete these items?"
      onOk={async () => {
        await sleep();
      }}
      onCancel={async () => {
        console.log('关闭');
      }}
    >
      Some descriptions
    </MsConfirm>
  );
});

export default () => {
  return (
    <>
      <Button onClick={() => MsConfirm.open(MyConfirm)}>打开</Button>
    </>
  );
};
