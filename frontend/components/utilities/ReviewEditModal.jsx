
import {
  Button, Form, Input, Modal, Rate
} from 'antd';
import PropTypes from 'prop-types';
import React, { useState } from 'react';
import ApiService from '../../utils/apiService';
import notificationWithIcon from '../../utils/notification';

const { TextArea } = Input;

function ReviewEditModal({ reviewEditModal, setReviewEditModal, setFetchAgain }) {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  // function to update reviews
  const onFinish = (values) => {
    setLoading(true);
    ApiService.put(`/api/v1/edit-room-review/${reviewEditModal?.reviewId}`, values)
      .then((response) => {
        setLoading(false);
        if (response?.result_code === 0) {
          notificationWithIcon('success', 'СӘТТІ', response?.result?.message || 'Пікіріңіз жаңартылды');
          form.resetFields();
          setFetchAgain((prevState) => !prevState);
          setReviewEditModal((prevState) => ({
            ...prevState, open: false, reviewId: null, rating: null, message: null
          }));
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
      title="Пікір мен бағаны өңдеу:"
      open={reviewEditModal.open}
      onOk={() => setReviewEditModal((prevState) => ({
        ...prevState, open: false, reviewId: null, rating: null, message: null
      }))}
      onCancel={() => setReviewEditModal((prevState) => ({
        ...prevState, open: false, reviewId: null, rating: null, message: null
      }))}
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
        initialValues={{
          rating: reviewEditModal?.rating || undefined,
          message: reviewEditModal?.message || undefined
        }}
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
            Пікірді жаңарту
          </Button>

          <Button
            className='login-form-button'
            style={{ marginLeft: '10px' }}
            type='default'
            size='large'
            danger
            onClick={() => setReviewEditModal((prevState) => ({
              ...prevState, open: false, reviewId: null, rating: null, message: null
            }))}
          >
            Жабу
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
}

ReviewEditModal.defaultProps = {
  reviewEditModal: {
    open: false, reviewId: null, rating: null, message: null
  }
};

ReviewEditModal.propTypes = {
  reviewEditModal: PropTypes.object
};

export default ReviewEditModal;
