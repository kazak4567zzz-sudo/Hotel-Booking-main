
import {
  LockOutlined, MailOutlined, PhoneOutlined, UserOutlined
} from '@ant-design/icons';
import {
  Button, DatePicker, Form, Input, Select
} from 'antd';
import dayjs from 'dayjs';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import MainLayout from '../../components/layout';
import PublicRoute from '../../components/routes/PublicRoute';
import ApiService from '../../utils/apiService';
import notificationWithIcon from '../../utils/notification';

const { TextArea } = Input;

function Registration() {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const router = useRouter();

  // function to handle register new user
  const onFinish = (values) => {
    setLoading(true);
    const data = {
      userName: values.userName,
      fullName: values.fullName,
      email: values.email,
      phone: values.phone,
      dob: dayjs(values.dob).format('YYYY-MM-DD'),
      gender: values.gender,
      address: values.address,
      password: values.password
    };

    ApiService.post('/api/v1/auth/registration', data)
      .then((response) => {
        setLoading(false);
        if (response?.result_code === 0) {
          notificationWithIcon('success', 'СӘТТІ', response?.result?.message || 'Тіркелу сәтті аяқталды');
          form.resetFields();
          router.push('/auth/login');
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
    <PublicRoute>
      <MainLayout title="Beach Resort — Тіркелу">
        <div style={{ width: '400px', minHeight: '80vh', margin: '0 auto' }}>
          <Form
            form={form}
            className='login-form'
            style={{ padding: '120px 0 40px' }}
            initialValues={{ remember: true }}
            name='beach-resort-registration-form'
            onFinish={onFinish}
          >
            <Form.Item
              name='userName'
              rules={[{
                required: true,
                message: 'Пайдаланушы атыңызды енгізіңіз!'
              }]}
            >
              <Input
                prefix={<UserOutlined className='site-form-item-icon' />}
                placeholder="Пайдаланушы аты"
                size='large'
                allowClear
              />
            </Form.Item>

            <Form.Item
              name='fullName'
              rules={[{
                required: true,
                message: 'Аты-жөніңізді енгізіңіз!'
              }]}
            >
              <Input
                prefix={<UserOutlined className='site-form-item-icon' />}
                placeholder="Аты-жөні"
                size='large'
                allowClear
              />
            </Form.Item>

            <Form.Item
              name='email'
              rules={[{
                required: true,
                message: 'Электрондық поштаңызды енгізіңіз!'
              }]}
            >
              <Input
                prefix={<MailOutlined className='site-form-item-icon' />}
                placeholder="Электрондық пошта"
                size='large'
                allowClear
              />
            </Form.Item>

            <Form.Item
              name='phone'
              rules={[{
                required: true,
                message: 'Телефон нөміріңізді енгізіңіз!'
              }]}
            >
              <Input
                prefix={<PhoneOutlined className='site-form-item-icon' />}
                placeholder="Телефон"
                size='large'
                allowClear
                type='tel'
              />
            </Form.Item>

            <Form.Item
              name='dob'
              rules={[
                {
                  required: true,
                  message: 'Туған күніңізді көрсетіңіз!'
                },
                {
                  validator: (_, value) => {
                    if (value && value.isAfter(dayjs().endOf('day'))) {
                      return Promise.reject(new Error('Туған күн болашақ күн болмауы керек!'));
                    }
                    return Promise.resolve();
                  }
                }
              ]}
            >
              <DatePicker
                style={{ width: '100%' }}
                placeholder="Туған күніңізді таңдаңыз"
                size='large'
                allowClear
                inputReadOnly
                disabledDate={(current) => current && current.isAfter(dayjs().endOf('day'))}
              />
            </Form.Item>

            <Form.Item
              name='gender'
              rules={[{
                required: true,
                message: 'Жынысыңызды таңдаңыз!'
              }]}
            >
              <Select placeholder="— жынысыңызды таңдаңыз —" size='large' allowClear>
                <Select.Option value='male'>Ер</Select.Option>
                <Select.Option value='female'>Әйел</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item
              name='address'
              rules={[{
                required: true,
                message: 'Мекенжайыңызды енгізіңіз!'
              }]}
            >
              <TextArea
                placeholder="Мекенжай"
                size='large'
                allowClear
                rows={2}
              />
            </Form.Item>

            <Form.Item
              name='password'
              rules={[{
                required: true,
                message: 'Құпиясөзіңізді енгізіңіз!'
              }]}
            >
              <Input.Password
                prefix={<LockOutlined className='site-form-item-icon' />}
                placeholder="Құпиясөз"
                size='large'
                allowClear
                type='tel'
              />
            </Form.Item>

            <Form.Item>
              <Button
                style={{ marginTop: '10px' }}
                className='login-form-button'
                htmlType='submit'
                type='primary'
                size='large'
                block
                loading={loading}
                disabled={loading}
              >
                Тіркелу
              </Button>
            </Form.Item>

            <Link
              className='btn-login-registration'
              href='/auth/login'
            >
              Немесе аккаунтқа кіріңіз
            </Link>
          </Form>
        </div>
      </MainLayout>
    </PublicRoute>
  );
}

export default Registration;
