import {
  EnvironmentOutlined, PhoneOutlined, UserOutlined
} from '@ant-design/icons';
import {
  Button, DatePicker, Form, Input, Modal, Result, Select
} from 'antd';
import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import useFetchData from '../../hooks/useFetchData';
import { reFetchData } from '../../store/slice/appSlice';
import ApiService from '../../utils/apiService';
import { setSessionUserKeyAgainstValue } from '../../utils/authentication';
import notificationWithIcon from '../../utils/notification';
import PageLoader from './PageLoader';

function ProfileEditModal({ editProfileModal, setEditProfileModal }) {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const [form] = Form.useForm();

  // fetch user profile API data
  const [fetchLoading, fetchError, fetchResponse] = useFetchData('/api/v1/get-user');

  // set form data from API data
  useEffect(() => {
    if (fetchResponse) {
      form.setFieldsValue({
        fullName: fetchResponse?.data?.fullName || undefined,
        phone: fetchResponse?.data?.phone || undefined,
        gender: fetchResponse?.data?.gender || undefined,
        dob: dayjs(fetchResponse?.data?.dob) || undefined,
        address: fetchResponse?.data?.address || undefined
      });
    }
  }, [fetchResponse, form]);

  // function to handle edit user profile
  const onFinish = (values) => {
    setLoading(true);
    ApiService.put('/api/v1/update-user', values)
      .then((response) => {
        setLoading(false);
        if (response?.result_code === 0) {
          notificationWithIcon('success', 'СӘТТІ', response?.result?.message || 'Жеке мәліметтеріңіз жаңартылды');

          // update local storage session user data
          setSessionUserKeyAgainstValue('fullName', response?.result?.data?.fullName);
          setSessionUserKeyAgainstValue('phone', response?.result?.data?.phone);
          setSessionUserKeyAgainstValue('gender', response?.result?.data?.gender);
          setSessionUserKeyAgainstValue('dob', response?.result?.data?.dob);
          setSessionUserKeyAgainstValue('address', response?.result?.data?.address);

          form.resetFields();
          dispatch(reFetchData());
          setEditProfileModal(false);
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
      title='Жеке мәліметтерді өңдеу'
      open={editProfileModal}
      onOk={() => setEditProfileModal(false)}
      onCancel={() => setEditProfileModal(false)}
      footer={[]}
      width={800}
    >
      {fetchLoading ? (<PageLoader />) : fetchError ? (
        <Result
          title='Деректерді жүктеу мүмкін болмады'
          subTitle={fetchError}
          status='error'
        />
      ) : (
        <Form
          form={form}
          className='login-form'
          name='create-new-user'
          onFinish={onFinish}
          layout='vertical'
        >
          <div className='two-grid-column'>
            <Form.Item
              className='w-full md:w-1/2'
              label='Аты-жөні'
              name='fullName'
              rules={[{
                required: true,
                message: 'Аты-жөніңізді енгізіңіз!'
              }]}
            >
              <Input
                prefix={<UserOutlined className='site-form-item-icon' />}
                placeholder='Аты-жөні'
                size='large'
                type='text'
                allowClear
              />
            </Form.Item>

            <Form.Item
              className='w-full md:w-1/2'
              label='Телефон'
              name='phone'
              rules={[{
                required: true,
                message: 'Телефон нөміріңізді енгізіңіз!'
              }]}
            >
              <Input
                prefix={<PhoneOutlined className='site-form-item-icon' />}
                placeholder='Телефон'
                size='large'
                type='text'
                allowClear
              />
            </Form.Item>
          </div>

          <div className='two-grid-column'>
            <Form.Item
              className='w-full md:w-1/2'
              label='Жынысы'
              name='gender'
              rules={[{
                required: true,
                message: 'Жынысыңызды таңдаңыз!'
              }]}
            >
              <Select
                placeholder='— жынысын таңдаңыз —'
                optionFilterProp='children'
                options={[
                  { value: 'male', label: 'Ер' },
                  { value: 'female', label: 'Әйел' }
                ]}
                size='large'
                allowClear
              />
            </Form.Item>

            <Form.Item
              className='w-full md:w-1/2'
              label='Туған күні'
              name='dob'
              rules={[{
                required: true,
                message: 'Туған күніңізді көрсетіңіз!'
              }]}
            >
              <DatePicker
                className='w-full'
                placeholder='Туған күніңізді таңдаңыз'
                format='YYYY-MM-DD'
                size='large'
                allowClear
              />
            </Form.Item>
          </div>

          <Form.Item
            className='w-full'
            label='Мекенжай'
            name='address'
            rules={[{
              required: true,
              message: 'Мекенжайыңызды енгізіңіз!'
            }]}
          >
            <Input
              prefix={<EnvironmentOutlined className='site-form-item-icon' />}
              placeholder='Мекенжай'
              size='large'
              type='text'
              allowClear
            />
          </Form.Item>

          <Form.Item>
            <Button
              className='login-form-button mt-4'
              htmlType='submit'
              type='primary'
              size='middle'
              loading={loading}
              disabled={loading}
            >
              Мәліметтерді жаңарту
            </Button>
          </Form.Item>
        </Form>
      )}
    </Modal>
  );
}

export default React.memo(ProfileEditModal);
