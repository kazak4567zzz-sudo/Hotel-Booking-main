import { Button, Modal, Select } from 'antd';
import React, { useEffect, useState } from 'react';
import ApiService from '../../utils/apiService';
import notificationWithIcon from '../../utils/notification';

function RoomStatusUpdateModal({ statusUpdateModal, setStatusUpdateModal, setFetchAgain }) {
  const [roomStatus, setRoomStatus] = useState([
    { value: 'approved', label: 'Расталған', disabled: false },
    { value: 'rejected', label: 'Қабылданбаған', disabled: false },
    { value: 'in-reviews', label: 'Пікір күтілуде', disabled: true }
  ]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (statusUpdateModal?.status === 'approved') {
      setRoomStatus([
        { value: 'approved', label: 'Расталған', disabled: true },
        { value: 'rejected', label: 'Қабылданбаған', disabled: true },
        { value: 'in-reviews', label: 'Пікір күтілуде', disabled: false }
      ]);
    }
  }, [statusUpdateModal]);

  // function to handle update room status
  const handleUpdateStatus = () => {
    if (!status) {
      notificationWithIcon('error', 'ҚАТЕ', 'Күйді жаңарту үшін алдымен жаңа күйді таңдаңыз');
    } else {
      setLoading(true);
      ApiService.put(
        `/api/v1/updated-booking-order/${statusUpdateModal?.roomId}`,
        { booking_status: status }
      )
        .then((res) => {
          setLoading(false);
          if (res?.result_code === 0) {
            notificationWithIcon('success', 'СӘТТІ', res?.result?.message || 'Күйі жаңартылды');
            setStatusUpdateModal((prevState) => ({ ...prevState, open: false, status: null }));
            setFetchAgain((prevState) => !prevState);
          } else {
            notificationWithIcon('error', 'ҚАТЕ', 'Серверде қате пайда болды. Кейінірек қайталап көріңіз.');
          }
        })
        .catch((err) => {
          setLoading(false);
          notificationWithIcon('error', 'ҚАТЕ', err?.response?.data?.result?.error?.message || err?.response?.data?.result?.error || 'Серверде қате пайда болды. Кейінірек қайталап көріңіз.');
        });
    }
  };

  return (
    <Modal
      title='Күйін жаңарту:'
      open={statusUpdateModal?.open}
      onOk={() => setStatusUpdateModal(
        (prevState) => ({ ...prevState, open: false, status: null })
      )}
      onCancel={() => setStatusUpdateModal(
        (prevState) => ({ ...prevState, open: false, status: null })
      )}
      footer={[
        <Button
          onClick={() => setStatusUpdateModal(
            (prevState) => ({ ...prevState, open: false, status: null })
          )}
          key='back'
        >
          Бас тарту
        </Button>,
        <Button
          onClick={handleUpdateStatus}
          type='primary'
          key='submit'
          disabled={loading}
          loading={loading}
        >
          Растау
        </Button>
      ]}
    >
      <Select
        className='w-full my-5'
        placeholder='— күйін таңдаңыз —'
        optionFilterProp='children'
        options={roomStatus}
        size='large'
        allowClear
        value={status}
        onChange={(value) => setStatus(value)}
      />
    </Modal>
  );
}

export default RoomStatusUpdateModal;
