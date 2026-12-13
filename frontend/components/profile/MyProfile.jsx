import displayText from '../../utils/displayText';
import { EditOutlined, ExclamationCircleFilled } from '@ant-design/icons';
import {
  Button, Descriptions, Image, Modal, Result, Skeleton, Tag, Tooltip, Upload
} from 'antd';
import getConfig from 'next/config';
import React, { useState, useEffect } from 'react';
import useFetchData from '../../hooks/useFetchData';
import ApiService from '../../utils/apiService';
import { getSessionToken, setSessionUserKeyAgainstValue } from '../../utils/authentication';
import notificationWithIcon from '../../utils/notification';
import { userStatusAsResponse } from '../../utils/responseAsStatus';
import ProfileEditModal from './ProfileEditModal';

const { publicRuntimeConfig } = getConfig();
// const { confirm } = Modal;

function MyProfile() {
  const [editProfileModal, setEditProfileModal] = useState(false);
  const token = getSessionToken();

  // fetch user profile API data
  const [loading, error, response] = useFetchData('/api/v1/get-user');

  // Sync the user verification status to session storage
  useEffect(() => {
    if (response?.data) {
      setSessionUserKeyAgainstValue('verified', response.data.verified);
    }
  }, [response]);

  // handle to change user avatar upload
  const props = {
    accept: 'image/*',
    name: 'avatar',
    action: `${publicRuntimeConfig.API_BASE_URL}/api/v1/avatar-update`,
    method: 'put',
    headers: { authorization: `Bearer ${token}` },
    onChange(info) {
      if (info.file.status === 'done') {
        // Handle response from API
        if (info?.file?.response?.result_code === 0) {
          notificationWithIcon('success', 'СӘТТІ', info?.file?.response?.result?.message || 'Профиль суретіңіз өзгертілді');
          // update local storage session user data
          setSessionUserKeyAgainstValue('avatar', info?.file?.response?.result?.data?.avatar);
          window.location.reload();
        } else {
          notificationWithIcon('error', 'ҚАТЕ', 'Серверде қате пайда болды. Кейінірек қайталап көріңіз.');
        }
      } else {
        notificationWithIcon('error', 'ҚАТЕ', info?.file?.response?.result?.error || 'Серверде қате пайда болды. Кейінірек қайталап көріңіз.');
      }
    }
  };

  // function handle verify user email mail send
  const handleVerifyEmail = () => {
    Modal.confirm({
      title: 'ПОШТАНЫ РАСТАУ СІЛТЕМЕСІН ЖІБЕРУ',
      icon: <ExclamationCircleFilled />,
      content: 'Электрондық поштаны растау сілтемесі жіберілсін бе?',
      onOk() {
        return new Promise((resolve, reject) => {
          ApiService.post('/api/v1/auth/send-email-verification-link')
            .then((res) => {
              if (res?.result_code === 0) {
                notificationWithIcon('success', 'СӘТТІ', res?.result?.message || 'Растау сілтемесі жіберілді');
                resolve();
              } else {
                notificationWithIcon('error', 'ҚАТЕ', 'Серверде қате пайда болды. Кейінірек қайталап көріңіз.');
                reject();
              }
            })
            .catch((err) => {
              notificationWithIcon('error', 'ҚАТЕ', err?.response?.data?.result?.error?.message || err?.response?.data?.result?.error || 'Серверде қате пайда болды. Кейінірек қайталап көріңіз.');
              reject();
            });
        }).catch(() => notificationWithIcon('error', 'ҚАТЕ', 'Қате пайда болды. Қайталап көріңіз.'));
      }
    });
  };

  return (
    <>
      <Skeleton loading={loading} paragraph={{ rows: 10 }} active avatar>
        {error ? (
          <Result
            title="Деректерді жүктеу мүмкін болмады"
            subTitle={error}
            status='error'
          />
        ) : (
          <Descriptions
            title="Жеке мәліметтер"
            bordered
            extra={(
              <>
                {response?.data && !response?.data?.verified && (
                  <Button
                    style={{ marginTop: '10px', marginRight: '20px' }}
                    onClick={handleVerifyEmail}
                    shape='default'
                    type='primary'
                    size='large'
                  >
                    Поштаны растау
                  </Button>
                )}

                <Button
                  style={{ marginTop: '10px', marginRight: '20px' }}
                  onClick={() => setEditProfileModal(true)}
                  shape='default'
                  type='primary'
                  size='large'
                >
                  Профильді өңдеу
                </Button>
              </>
            )}
          >
            <Descriptions.Item label="Профиль суреті" span={3}>
              {response?.data?.avatar ? (
                <Image
                  style={{ width: '100px', height: '100px' }}
                  src={response?.data?.avatar}
                  crossOrigin='anonymous'
                  alt='user-image'
                />
              ) : 'Көрсетілмеген'}

              {/* user avatar change */}
              <div style={{ position: 'absolute', marginTop: '-7rem', marginLeft: '5.5rem' }}>
                <Upload {...props}>
                  <Tooltip title="Профиль суретін өзгерту">
                    <Button
                      icon={<EditOutlined />}
                      type='default'
                      shape='circle'
                    />
                  </Tooltip>
                </Upload>
              </div>
            </Descriptions.Item>

            <Descriptions.Item label="Аты-жөні">
              {response?.data?.fullName}
            </Descriptions.Item>
            <Descriptions.Item label="Пайдаланушы аты" span={2}>
              {response?.data?.userName}
            </Descriptions.Item>
            <Descriptions.Item label="Электрондық пошта">
              {response?.data?.email}
            </Descriptions.Item>
            <Descriptions.Item label="Телефон" span={2}>
              {response?.data?.phone}
            </Descriptions.Item>

            <Descriptions.Item label="Рөлі">
              <Tag
                style={{ width: '60px', textAlign: 'center', textTransform: 'capitalize' }}
                color={response?.data?.role === 'admin' ? 'magenta' : 'purple'}
              >
                {displayText(response?.data?.role)}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Күйі" span={2}>
              <Tag
                style={{ width: '70px', textAlign: 'center', textTransform: 'capitalize' }}
                color={userStatusAsResponse(response?.data?.status).color}
              >
                {userStatusAsResponse(response?.data?.status).level}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Расталған">
              <Tag
                style={{ width: '50px', textAlign: 'center', textTransform: 'capitalize' }}
                color={response?.data?.verified ? 'success' : 'error'}
              >
                {response?.data?.verified ? 'Иә' : 'Жоқ'}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Туған күні" span={2}>
              {response?.data?.dob?.split('T')[0] || 'Көрсетілмеген'}
            </Descriptions.Item>

            <Descriptions.Item label="Соңғы жаңартылған күні">
              {response?.data?.updatedAt?.split('T')[0]}
            </Descriptions.Item>
            <Descriptions.Item label="Тіркелген күні" span={2}>
              {response?.data?.createdAt?.split('T')[0]}
            </Descriptions.Item>

            <Descriptions.Item label="Мекенжай" span={3}>
              {response?.data?.address}
            </Descriptions.Item>
          </Descriptions>
        )}
      </Skeleton>

      {/* profile edit modal component */}
      {editProfileModal && (
        <ProfileEditModal
          editProfileModal={editProfileModal}
          setEditProfileModal={setEditProfileModal}
        />
      )}
    </>
  );
}

export default React.memo(MyProfile);
