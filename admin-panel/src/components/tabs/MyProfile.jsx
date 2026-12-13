import { EditOutlined } from '@ant-design/icons';
import {
  Button, Descriptions, Image, Result, Skeleton, Tag, Tooltip, Upload
} from 'antd';
import ImgCrop from 'antd-img-crop';
import React, { useState } from 'react';
import displayText from '../../utils/displayText';
import useFetchData from '../../hooks/useFetchData';
import { getSessionToken, setSessionUserKeyAgainstValue } from '../../utils/authentication';
import notificationWithIcon from '../../utils/notification';
import { userStatusAsResponse } from '../../utils/responseAsStatus';
import ProfileEditModal from '../shared/ProfileEditModal';

function MyProfile() {
  const token = getSessionToken();
  const [editProfileModal, setEditProfileModal] = useState(false);

  // fetch user profile API data
  const [loading, error, response] = useFetchData('/api/v1/get-user');

  // handle to change user avatar upload
  const props = {
    accept: 'image/*',
    name: 'avatar',
    action: `${process.env.REACT_APP_API_BASE_URL}/api/v1/avatar-update`,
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

  return (
    <>
      <Skeleton loading={loading} paragraph={{ rows: 10 }} active avatar>
        {error ? (
          <Result
            title='Деректерді жүктеу мүмкін болмады'
            subTitle={error}
            status='error'
          />
        ) : (
          <Descriptions
            title='Жеке мәліметтерім'
            bordered
            extra={(
              <Button
                onClick={() => setEditProfileModal(true)}
                shape='default'
                type='primary'
                size='middle'
              >
                Профильді өңдеу
              </Button>
            )}
          >
            <Descriptions.Item label='Профиль суреті' span={3}>
              {response?.data?.avatar ? (
                <Image
                  className='!w-[100px] !h-[100px]'
                  src={response?.data?.avatar}
                  crossOrigin='anonymous'
                  alt='user-image'
                />
              ) : 'Көрсетілмеген'}

              {/* user avatar change */}
              <div className='absolute ml-24 -mt-[8.5rem]'>
                <ImgCrop grid rotate modalTitle='Суретті қиып алу' modalOk='Сақтау' modalCancel='Бас тарту'>
                  <Upload {...props}>
                    <Tooltip title='Профиль суретін өзгерту'>
                      <Button
                        icon={<EditOutlined className='pb-14' />}
                        type='default'
                        shape='circle'
                      />
                    </Tooltip>
                  </Upload>
                </ImgCrop>
              </div>
            </Descriptions.Item>

            <Descriptions.Item label='Аты-жөні'>
              {response?.data?.fullName}
            </Descriptions.Item>
            <Descriptions.Item label='Пайдаланушы аты' span={2}>
              {response?.data?.userName}
            </Descriptions.Item>
            <Descriptions.Item label='Электрондық пошта'>
              {response?.data?.email}
            </Descriptions.Item>
            <Descriptions.Item label='Телефон' span={2}>
              {response?.data?.phone}
            </Descriptions.Item>

            <Descriptions.Item label='Рөлі'>
              <Tag
                className='w-[60px] text-center uppercase'
                color={response?.data?.role === 'admin' ? 'magenta' : 'purple'}
              >
                {displayText(response?.data?.role)}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label='Күйі' span={2}>
              <Tag
                className='w-[70px] text-center uppercase'
                color={userStatusAsResponse(response?.data?.status).color}
              >
                {userStatusAsResponse(response?.data?.status).level}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label='Расталған'>
              <Tag
                className='w-[50px] text-center uppercase'
                color={response?.data?.verified ? 'success' : 'error'}
              >
                {response?.data?.verified ? 'Иә' : 'Жоқ'}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label='Туған күні' span={2}>
              {response?.data?.dob?.split('T')[0] || 'Көрсетілмеген'}
            </Descriptions.Item>

            <Descriptions.Item label='Соңғы жаңартылған күні'>
              {response?.data?.updatedAt?.split('T')[0]}
            </Descriptions.Item>
            <Descriptions.Item label='Тіркелген күні' span={2}>
              {response?.data?.createdAt?.split('T')[0]}
            </Descriptions.Item>

            <Descriptions.Item label='Мекенжай' span={3}>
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
