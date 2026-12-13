
import { MailOutlined } from '@ant-design/icons';
import { Button, Form, Input } from 'antd';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import MainLayout from '../../../components/layout';
import PublicRoute from '../../../components/routes/PublicRoute';
import ApiService from '../../../utils/apiService';
import notificationWithIcon from '../../../utils/notification';

function ForgotPassword() {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const router = useRouter();

  const onFinish = (values) => {
    setLoading(true);
    ApiService.post('/api/v1/auth/forgot-password', values)
      .then((response) => {
        setLoading(false);
        if (response?.result_code === 0) {
          notificationWithIcon('success', 'СӘТТІ', response?.result?.message || 'Құпиясөзді қалпына келтіру хаты жіберілді');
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
      <MainLayout title="Beach Resort — Құпиясөзді қалпына келтіру">
        <div style={{ width: '400px', height: 'calc(100vh - 205px)', margin: '0 auto' }}>
          <Form
            form={form}
            className='login-form'
            style={{ paddingTop: '200px' }}
            initialValues={{ remember: true }}
            name='beach-resort-forgot-password-form'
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
                autoComplete='off'
              />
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
                Құпиясөзді ұмыттыңыз ба?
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

export default ForgotPassword;
