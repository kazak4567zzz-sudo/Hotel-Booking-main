import { ExclamationCircleFilled } from '@ant-design/icons';
import {
  Button, Descriptions, Image, Modal, Result, Skeleton, Tag
} from 'antd';
import React from 'react';
import { useDispatch } from 'react-redux';
import displayText from '../../utils/displayText';
import useFetchData from '../../hooks/useFetchData';
import { reFetchData } from '../../store/slice/appSlice';
import ApiService from '../../utils/apiService';
import { getSessionUser } from '../../utils/authentication';
import notificationWithIcon from '../../utils/notification';
import { userStatusAsResponse } from '../../utils/responseAsStatus';

const { confirm } = Modal;

function UserDetails({ id }) {
  const dispatch = useDispatch();
  const user = getSessionUser();

  // fetch user-details API data
  const [loading, error, response] = useFetchData(`/api/v1/get-user/${id}`);

  // function to handle blocked user
  const blockedUser = () => {
    confirm({
      title: 'ПАЙДАЛАНУШЫНЫ БҰҒАТТАУ',
      icon: <ExclamationCircleFilled />,
      content: 'Осы пайдаланушыны бұғаттағыңыз келе ме?',
      onOk() {
        return new Promise((resolve, reject) => {
          ApiService.put(`/api/v1/blocked-user/${id}`)
            .then((res) => {
              if (res?.result_code === 0) {
                notificationWithIcon('success', 'СӘТТІ', res?.result?.message || 'Пайдаланушы бұғатталды');
                dispatch(reFetchData());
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

  // function to handle unblocked user
  const unblockedUser = () => {
    confirm({
      title: 'БҰҒАТТАУДЫ АЛУ',
      icon: <ExclamationCircleFilled />,
      content: 'Осы пайдаланушының бұғаттауын алғыңыз келе ме?',
      onOk() {
        return new Promise((resolve, reject) => {
          ApiService.put(`/api/v1/unblocked-user/${id}`)
            .then((res) => {
              if (res?.result_code === 0) {
                notificationWithIcon('success', 'СӘТТІ', res?.result?.message || 'Пайдаланушының бұғаттауы алынды');
                dispatch(reFetchData());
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
    <Skeleton loading={loading} paragraph={{ rows: 10 }} active avatar>
      {error ? (
        <Result
          title='Деректерді жүктеу мүмкін болмады'
          subTitle={error}
          status='error'
        />
      ) : (
        <Descriptions
          title='Пайдаланушы туралы мәліметтер'
          bordered
          extra={user?.id !== id && (response?.data?.status === 'blocked' ? (
            <Button onClick={unblockedUser} type='default' danger>
              Бұғаттауды алу
            </Button>
          ) : (
            <Button onClick={blockedUser} type='default' danger>
              Пайдаланушыны бұғаттау
            </Button>
          ))}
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
  );
}

export default React.memo(UserDetails);
