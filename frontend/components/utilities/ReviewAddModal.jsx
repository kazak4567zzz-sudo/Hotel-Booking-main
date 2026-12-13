
import {
  Button, Form, Input, Modal, Rate
} from 'antd';
import PropTypes from 'prop-types';
import React, { useState } from 'react';
import ApiService from '../../utils/apiService';
import notificationWithIcon from '../../utils/notification';

const { TextArea } = Input;

function ReviewAddModal({ addReviewModal, setAddReviewModal, setFetchAgain }) {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  // function to handle submit reviews
  const onFinish = (values) => {
    setLoading(true);
    ApiService.post(`/api/v1/room-review-add/${addReviewModal?.bookingId}`, values)
      .then((response) => {
        setLoading(false);
        if (response?.result_code === 0) {
          notificationWithIcon('success', 'СӘТТІ', response?.result?.message || 'Пікіріңіз жарияланды');
          form.resetFields();
          setFetchAgain((prevState) => !prevState);
          setAddReviewModal((prevState) => ({ ...prevState, open: false, bookingId: null }));
        } else {
          notificationWithIcon('error', 'ҚАТЕ', 'Серверде қате пайда болды. Кейінірек қайталап көріңіз.');
        }
      })
      .catch((err) => {
        setLoading(false);
        notificationWithIcon('error', 'ҚАТЕ', err?.response?.data?.result?.error?.message || err?.response?.data?.result?.error || 'Серверде қате пайда болды. Кейінірек қайталап көріңіз.');
      });
  };

  return (
    <Modal
      title="Брондалған нөмір туралы пікір қалдыру:"
      open={addReviewModal.open}
      onOk={() => setAddReviewModal(
        (prevState) => ({ ...prevState, open: false, bookingId: null })
      )}
      onCancel={() => setAddReviewModal(
        (prevState) => ({ ...prevState, open: false, bookingId: null })
      )}
      closable={false}
      centered
      footer={[]}
    >
      <Form
        form={form}
        className='login-form'
        name='create-new-user'
        onFinish={onFinish}
        layout='vertical'
      >
        <Form.Item
          label="Баға"
          name='rating'
          rules={[{
            required: true,
            message: 'Баға қойыңыз!'
          }]}
        >
          <Rate count={5} />
        </Form.Item>

        <Form.Item
          label="Пікір"
          name='message'
          rules={[{
            required: true,
            message: 'Пікіріңізді жазыңыз!'
          }]}
        >
          <TextArea
            style={{ height: 100, resize: 'none' }}
            placeholder="Пікіріңізді осында жазыңыз"
            maxLength={100}
            showCount
          />
        </Form.Item>

        <Form.Item style={{ paddingTop: '10px' }}>
          <Button
            className='login-form-button'
            htmlType='submit'
            type='primary'
            size='large'
            loading={loading}
            disabled={loading}
          >
            Пікірді жіберу
          </Button>

          <Button
            className='login-form-button'
            style={{ marginLeft: '10px' }}
            type='default'
            size='large'
            danger
            onClick={() => setAddReviewModal(
              (prevState) => ({ ...prevState, open: false, bookingId: null })
            )}
          >
            Жабу
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
}

ReviewAddModal.defaultProps = {
  addReviewModal: { open: false, bookingId: null }
};

ReviewAddModal.propTypes = {
  addReviewModal: PropTypes.object
};

export default ReviewAddModal;
