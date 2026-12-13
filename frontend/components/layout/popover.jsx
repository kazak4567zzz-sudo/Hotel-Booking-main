
import { HistoryOutlined, LogoutOutlined, UserOutlined } from '@ant-design/icons';
import {
  Avatar, Button, Popover, Typography
} from 'antd';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import useMediaQuery from '../../hooks/useMediaQuery';
import ApiService from '../../utils/apiService';
import { getSessionUser, removeSessionAndLogoutUser } from '../../utils/authentication';
import notificationWithIcon from '../../utils/notification';

const { Title } = Typography;

function UserPopover({ scrolled }) {
  const isDesktop = useMediaQuery('(min-width: 1200px)');
  const [loading, setLoading] = useState();
  const user = getSessionUser();
  const router = useRouter();

  // function to handle user logout
  const userLogout = async () => {
    setLoading(true);
    try {
      const response = await ApiService.post('/api/v1/auth/logout');
      if (response?.result_code === 0) {
        removeSessionAndLogoutUser();
        setLoading(false);
      } else {
        notificationWithIcon('error', 'ҚАТЕ', 'Серверде қате пайда болды. Кейінірек қайталап көріңіз.');
        removeSessionAndLogoutUser();
        setLoading(false);
      }
    } catch (error) {
      notificationWithIcon('error', 'ҚАТЕ', error?.response?.data?.result?.error || 'Серверде қате пайда болды. Кейінірек қайталап көріңіз.');
      removeSessionAndLogoutUser();
      setLoading(false);
    }
  };

  return (
    <div className='navbar-user-wrap'>
      {isDesktop && (
        <span className={`navbar-welcome-text ${router.pathname !== '/' || scrolled ? 'scrolled' : ''}`}>
          {`Қош келдіңіз! ${user?.fullName || 'Көрсетілмеген'}`}
        </span>
      )}

      <Popover
        placement='bottomRight'
        trigger='hover'
        title={(
          <span style={{ fontSize: '18px' }}>
            {user?.fullName}
          </span>
      )}
        content={(
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'start' }}>
            <Button
              style={{ color: '#000', padding: '0px' }}
              onClick={() => router.push('/profile?tab=my-profile')}
              icon={<UserOutlined />}
              size='middle'
              type='link'
            >
              Жеке кабинет
            </Button>
            <Button
              style={{ color: '#000', padding: '0px' }}
              onClick={() => router.push('/profile?tab=booking-history')}
              icon={<HistoryOutlined />}
              size='middle'
              type='link'
            >
              Брондау тарихы
            </Button>
            <Button
              style={{ color: '#000', padding: '0px' }}
              icon={<LogoutOutlined />}
              onClick={userLogout}
              size='middle'
              type='link'
              loading={loading}
              disabled={loading}
            >
              Шығу
            </Button>
          </div>
        )}
      >
        <Avatar
          className='navbar-avatar'
          src={(
            <img
              src={user?.avatar || 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg'}
              alt='avatar-img'
            />
        )}
          size='large'
        />
      </Popover>
    </div>
  );
}

export default UserPopover;
