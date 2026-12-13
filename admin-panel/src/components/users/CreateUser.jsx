import {
  EnvironmentOutlined, LockOutlined, MailOutlined, PhoneOutlined, UserOutlined
} from '@ant-design/icons';
import {
  Button, DatePicker, Form, Input, Select
} from 'antd';
import dayjs from 'dayjs';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { reFetchData } from '../../store/slice/appSlice';
import ApiService from '../../utils/apiService';
import notificationWithIcon from '../../utils/notification';

function CreateUser() {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const [form] = Form.useForm();

  // function to handle register new user
  const onFinish = (values) => {
    setLoading(true);
    const data = {
      userName: values.userName,
      fullName: values.fullName,
      email: values.email,
      phone: values.phone,
      role: values.role,
      gender: values.gender,
      dob: dayjs(values.dob).format('YYYY-MM-DD'),
      address: values.address,
      password: values.password
    };

    ApiService.post('/api/v1/create-user', data)
      .then((response) => {
        setLoading(false);
        if (response?.result_code === 0) {
          notificationWithIcon('success', 'СӘТТІ', response?.result?.message || 'Жаңа пайдаланушы тіркелді');
          form.resetFields();
          dispatch(reFetchData());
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
          label='Пайдаланушы аты'
          name='userName'
          rules={[{
            required: true,
            message: 'Пайдаланушы атын енгізіңіз!'
          }]}
        >
          <Input
            prefix={<UserOutlined className='site-form-item-icon' />}
            placeholder='Пайдаланушы аты'
            size='large'
            type='text'
            allowClear
          />
        </Form.Item>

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
      </div>

      <div className='two-grid-column'>
        <Form.Item
          className='w-full md:w-1/2'
          label='Электрондық пошта'
          name='email'
          rules={[{
            type: 'email',
            required: true,
            message: 'Электрондық поштаңызды енгізіңіз!'
          }]}
        >
          <Input
            prefix={<MailOutlined className='site-form-item-icon' />}
            placeholder='Электрондық пошта'
            size='large'
            type='email'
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
          label='Рөлі'
          name='role'
          rules={[{
            required: true,
            message: 'Рөлді таңдаңыз!'
          }]}
        >
          <Select
            placeholder='— рөлді таңдаңыз —'
            optionFilterProp='children'
            options={[
              { value: 'user', label: 'Қонақ' },
              { value: 'admin', label: 'Әкімші' }
            ]}
            size='large'
            allowClear
          />
        </Form.Item>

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
      </div>

      <div className='two-grid-column'>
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
            size='large'
            allowClear
          />
        </Form.Item>

        <Form.Item
          className='w-full md:w-1/2'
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
      </div>

      <div className='two-grid-column'>
        <Form.Item
          className='w-full md:w-[49.5%]'
          label='Құпиясөз'
          name='password'
          rules={[{
            required: true,
            message: 'Құпиясөзіңізді енгізіңіз!'
          }]}
        >
          <Input.Password
            prefix={<LockOutlined className='site-form-item-icon' />}
            placeholder='Құпиясөз'
            size='large'
            type='text'
            allowClear
          />
        </Form.Item>
      </div>

      <Form.Item>
        <Button
          className='login-form-button mt-4'
          htmlType='submit'
          type='primary'
          size='large'
          loading={loading}
          disabled={loading}
        >
          Пайдаланушыны тіркеу
        </Button>
      </Form.Item>
    </Form>
  );
}

export default React.memo(CreateUser);
