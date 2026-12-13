
import { Result } from 'antd';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import MainLayout from '../../../components/layout';
import PrivateRoute from '../../../components/routes/PrivateRoute';
import Loading from '../../../components/shared/Loading';
import ApiService from '../../../utils/apiService';
import { setSessionUserKeyAgainstValue } from '../../../utils/authentication';
import notificationWithIcon from '../../../utils/notification';

function VerifyEmail() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    if (router.query.token) {
      setLoading(true);
      ApiService.post(`/api/v1/auth/verify-email/${router.query.token}`)
        .then((res) => {
          if (res?.result_code === 0) {
            notificationWithIcon('success', 'СӘТТІ', res?.result?.message || 'Растау сілтемесі жіберілді');
            setSessionUserKeyAgainstValue('verified', true);
            router.push('/profile?tab=my-profile');
            setLoading(false);
          } else {
            notificationWithIcon('error', 'ҚАТЕ', 'Серверде қате пайда болды. Кейінірек қайталап көріңіз.');
            setError('Серверде қате пайда болды. Кейінірек қайталап көріңіз.');
            setLoading(false);
          }
        })
        .catch((err) => {
          notificationWithIcon('error', 'ҚАТЕ', err?.response?.data?.result?.error?.message || err?.response?.data?.result?.error || 'Серверде қате пайда болды. Кейінірек қайталап көріңіз.');
          setError(err?.response?.data?.result?.error?.message || err?.response?.data?.result?.error || 'Серверде қате пайда болды. Кейінірек қайталап көріңіз.');
          setLoading(false);
        });
    }
  }, [router.query.token]);

  return (
    <PrivateRoute>
      <MainLayout title="Beach Resort — Поштаны растау">
        <div style={{ width: '400px', height: 'calc(100vh - 205px)', margin: '0 auto' }}>
          {/* loader showing */}
          {loading && (<Loading />)}

          {/* error showing */}
          {error && (
            <Result
              status='500'
              title="Қате"
              subTitle={error}
              extra={(
                <Link className='btn-primary' href='/'>
                  Басты бетке оралу
                </Link>
              )}
            />
          )}
        </div>
      </MainLayout>
    </PrivateRoute>
  );
}

export default VerifyEmail;
