
import { ExclamationCircleFilled, SortAscendingOutlined, SortDescendingOutlined } from '@ant-design/icons';
import {
  Button, Modal, Rate, Result, Space, Table, Tag, Tooltip
} from 'antd';
import Link from 'next/link';
import React, { useState } from 'react';
import useFetchData from '../../hooks/useFetchData';
import ApiService from '../../utils/apiService';
import arrayToCommaSeparatedText from '../../utils/arrayToCommaSeparatedText';
import displayText from '../../utils/displayText';
import notificationWithIcon from '../../utils/notification';
import { bookingStatusAsResponse } from '../../utils/responseAsStatus';
import ReviewAddModal from '../utilities/ReviewAddModal';

// const { confirm } = Modal;

function BookingHistory() {
  const [fetchAgain, setFetchAgain] = useState(false);
  const [filter, setFilter] = useState({
    page: 1, limit: 10, sort: 'desc'
  });
  const [addReviewModal, setAddReviewModal] = useState({
    open: false, bookingId: null
  });

  // fetch user booking history API data
  const [loading, error, response] = useFetchData(`/api/v1/get-user-booking-orders?limit=${filter.limit}&page=${filter.page}&sort=${filter.sort}`, fetchAgain);

  // function handle cancel room booking order
  const handleCancelBookingOrder = (id) => {
    Modal.confirm({
      // title: 'SEND EMAIL VERIFICATION LINK',
      icon: <ExclamationCircleFilled />,
      content: 'Нөмір брондауынан бас тартқыңыз келе ме?',
      onOk() {
        return new Promise((resolve, reject) => {
          ApiService.put(`/api/v1/cancel-booking-order/${id}`)
            .then((res) => {
              if (res?.result_code === 0) {
                notificationWithIcon('success', 'СӘТТІ', res?.result?.message || 'Брондаудан бас тартылды');
                setFetchAgain(!fetchAgain);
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
      {error ? (
        typeof error === 'string' && error.toLowerCase().includes('Брондаулар жоқ') ? (
          <Result
            title="Әзірге брондаулар жоқ"
            subTitle="Сіз әлі нөмір брондамадыңыз. Жайлы нөмірлерімізді қарап, демалысыңызды жоспарлаңыз!"
            status='info'
            extra={(
              <Link href='/rooms'>
                <Button className='gradient-primary-btn' type='primary' size='large'>
                  Нөмірлерді қарау
                </Button>
              </Link>
            )}
          />
        ) : (
          <Result
            title="Деректерді жүктеу мүмкін болмады"
            subTitle={error}
            status='500'
            extra={(
              <Button
                className='gradient-primary-btn'
                onClick={() => setFetchAgain(!fetchAgain)}
                type='primary'
                size='large'
                loading={loading}
                disabled={loading}
              >
                Қайталап көру
              </Button>
            )}
          />
        )
      ) : (
        <Table
          className='h-[74vh] overflow-y-scroll'
          columns={[
            {
              key: 1,
              title: (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  Брондалған күндер
                  {filter.sort === 'asce'
                    ? (<SortAscendingOutlined />)
                    : (<SortDescendingOutlined />)}
                </div>
              ),
              dataIndex: 'booking_dates',
              render: (data) => (
                arrayToCommaSeparatedText(data?.map(
                  (date) => (date.split('T')[0])
                ))
              ),
              sorter: true,
              sortOrder: filter.sort,
              align: 'left'
            },
            {
              key: 2,
              title: 'Брондалған нөмір',
              dataIndex: 'room',
              render: (data) => (
                <Link href={`/rooms/${data?.room_slug}`} target='_blank'>
                  <Button
                    className='btn-primary'
                    size='large'
                    type='link'
                  >
                    {displayText(data?.room_name) || 'Көрсетілмеген'}
                  </Button>
                </Link>
              ),
              align: 'center'
            },
            {
              key: 3,
              title: 'Брондау күйі',
              dataIndex: 'booking_status',
              render: (data) => (
                <Tag color={bookingStatusAsResponse(data).color}>
                  {bookingStatusAsResponse(data).level}
                </Tag>
              ),
              align: 'center'
            },
            {
              key: 'upi',
              title: 'Төлем мәліметтері',
              render: (_, record) => (
                <div style={{ fontSize: 12, lineHeight: '1.6' }}>
                  {record?.upi_id ? (
                    <>
                      <div><strong>UPI:</strong> {record.upi_id}</div>
                      <div><strong>Транзакция:</strong> {record.transaction_id}</div>
                    </>
                  ) : 'Көрсетілмеген'}
                </div>
              ),
              align: 'center'
            },
            {
              key: 4,
              title: 'Пікір мен баға',
              dataIndex: 'reviews',
              render: (data) => (
                <Tooltip
                  title={displayText(data?.message)}
                  placement='top'
                  trigger='hover'
                >
                  <span>
                    {data ? (
                      <Rate value={data?.rating} disabled />
                    ) : 'Көрсетілмеген'}
                  </span>
                </Tooltip>
              ),
              align: 'center'
            },
            {
              key: 5,
              title: 'Әрекеттер',
              dataIndex: 'actions',
              render: (_, record) => (
                <Space size='middle'>
                  {record?.booking_status === 'pending' && (
                    <Button
                      className='w-[85px]'
                      type='default'
                      size='middle'
                      danger
                      onClick={() => handleCancelBookingOrder(record?.id)}
                    >
                      Брондаудан бас тарту
                    </Button>
                  )}

                  {record?.booking_status === 'in-reviews' && (
                    <Button
                      className='w-[85px]'
                      type='primary'
                      size='middle'
                      onClick={() => setAddReviewModal(
                        (prevState) => ({ ...prevState, open: true, bookingId: record?.id })
                      )}
                    >
                      Пікір қалдыру
                    </Button>
                  )}

                  {(record?.booking_status === 'cancel' || record?.booking_status === 'rejected') && 'Ақшаны қайтару туралы мәліметті поштаңыздан қараңыз!'}
                  {(record?.booking_status === 'approved' || record?.booking_status === 'completed') && 'Әрекет қолжетімсіз'}
                </Space>
              ),
              align: 'center'
            }
          ]}
          dataSource={response?.data?.rows}
          pagination={{
            // pagination
            total: response?.data?.total_page,
            current: response?.data?.current_page,
            hideOnSinglePage: false,
            onChange: (data) => setFilter((prevSate) => ({ ...prevSate, page: data })),
            // limit
            defaultPageSize: filter?.limit,
            pageSize: response?.result?.limit,
            pageSizeOptions: [5, 10, 20, 30, 40, 50, 100],
            showSizeChanger: true,
            onShowSizeChange: (_, num) => setFilter((prevSate) => ({ ...prevSate, limit: num })),
            // settings
            position: ['bottomCenter']
          }}
          // sort
          sortDirections={['asce', 'desc']}
          onChange={(_, __, sorter) => setFilter(
            (prevSate) => ({ ...prevSate, sort: sorter?.order || 'asce' })
          )}
          showSorterTooltip={false}
          loading={loading}
          rowKey='id'
          bordered
        />
      )}

      {/* to review add modal component */}
      {addReviewModal?.open && (
        <ReviewAddModal
          addReviewModal={addReviewModal}
          setAddReviewModal={setAddReviewModal}
          setFetchAgain={setFetchAgain}
        />
      )}
    </>
  );
}

export default BookingHistory;
