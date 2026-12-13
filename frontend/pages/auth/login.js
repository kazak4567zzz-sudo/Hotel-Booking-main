
import { LockOutlined, MailOutlined } from '@ant-design/icons';
import {
  Button, Checkbox, Form, Input
} from 'antd';
import Link from 'next/link';
import React, { useState } from 'react';
import MainLayout from '../../components/layout';
import PublicRoute from '../../components/routes/PublicRoute';
import ApiService from '../../utils/apiService';
import { setSessionUserAndToken } from '../../utils/authentication';
import notificationWithIcon from '../../utils/notification';

function Login() {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const onFinish = (values) => {
    setLoading(true);
    ApiService.post('/api/v1/auth/login', values)
      .then((response) => {
        setLoading(false);
        if (response?.result_code === 0) {
          setSessionUserAndToken(response?.result?.data, response?.access_token, response?.refresh_token);
          form.resetFields();
          window.location.href = '/profile?tab=my-profile';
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
      <MainLayout title="Beach Resort — Кіру">
        <div style={{ width: '400px', minHeight: '80vh', margin: '0 auto' }}>
          <Form
            form={form}
            className='login-form'
            style={{ padding: '160px 0 40px' }}
            initialValues={{ remember: true }}
            name='beach-resort-login-form'
            onFinish={onFinish}
          >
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
                type='password'
                size='large'
              />
            </Form.Item>

            <Form.Item>
              <Form.Item
                valuePropName='checked'
                name='remember'
                noStyle
              >
                <Checkbox>Мені есте сақтау</Checkbox>
              </Form.Item>

              <Link
                className='btn-forgot-password'
                href='/auth/forgot-password'
              >
                Құпиясөзді ұмыттыңыз ба?
              </Link>
            </Form.Item>

            <Form.Item>
              <Button
                className='login-form-button'
                htmlType='submit'
                type='primary'
                size='large'
                block
                loading={loading}
                disabled={loading}
              >
                Кіру
              </Button>
            </Form.Item>

            <Link
              className='btn-login-registration'
              href='/auth/registration'
            >
              Немесе тіркеліңіз
            </Link>
          </Form>
        </div>
      </MainLayout>
    </PublicRoute>
  );
}

export default Login;
