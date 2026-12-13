import {
  Button, Empty, Pagination, Rate, Result, Skeleton, Tag, Tooltip
} from 'antd';
import React, { useEffect, useState } from 'react';
import { v4 as uniqueId } from 'uuid';
import displayText from '../../utils/displayText';
import useFetchData from '../../hooks/useFetchData';
import arrayToCommaSeparatedText from '../../utils/arrayToCommaSeparatedText';
import { bookingStatusAsResponse } from '../../utils/responseAsStatus';
import QueryOptions from '../shared/QueryOptions';
import RoomStatusUpdateModal from '../shared/RoomStatusUpdateModal';

function Orders() {
  const [fetchAgain, setFetchAgain] = useState(false);
  const [query, setQuery] = useState({
    search: '', sort: 'desc', page: '1', rows: '10'
  });
  const [statusUpdateModal, setStatusUpdateModal] = useState(
    { open: false, roomId: null, status: null }
  );

  // fetch booking-list API data
  const [loading, error, response] = useFetchData(`/api/v1/get-all-booking-orders?keyword=${query.search}&limit=${query.rows}&page=${query.page}&sort=${query.sort}`, fetchAgain);

  // reset query options
  useEffect(() => {
    setQuery((prevState) => ({ ...prevState, page: '1' }));
  }, [query.rows, query.search]);

  return (
    <div>
      {/* booking list ― query section */}
      <QueryOptions query={query} setQuery={setQuery} disabledSearch />

      {/* room list ― content section */}
      <div className='w-full flex flex-row flex-wrap items-center justify-center gap-2'>
        {error ? (
          <Result
            title='Деректерді жүктеу мүмкін болмады'
            subTitle={error}
            status='error'
          />
        ) : (
          <Skeleton loading={loading} paragraph={{ rows: 10 }} active>
            {response?.data?.rows?.length === 0 ? (
              <Empty
                className='mt-10'
                description={(<span>Деректер табылмады.</span>)}
              />
            ) : (
              <div className='table-layout'>
                <div className='table-layout-container'>
                  <table className='data-table'>
                    {/* data table ― head */}
                    <thead className='data-table-head'>
                      <tr className='data-table-head-tr'>
                        <th className='data-table-head-tr-th' scope='col'>
                          Брондалған күндер
                        </th>
                        <th className='data-table-head-tr-th' scope='col'>
                          Брондау күйі
                        </th>
                        <th className='data-table-head-tr-th text-center' scope='col'>
                          Брондаған қонақ
                        </th>
                        <th className='data-table-head-tr-th' scope='col'>
                          Брондалған нөмір
                        </th>
                        <th className='data-table-head-tr-th text-center' scope='col'>
                          Табыс
                        </th>
                        <th className='data-table-head-tr-th text-center' scope='col'>
                          UPI идентификаторы
                        </th>
                        <th className='data-table-head-tr-th text-center' scope='col'>
                          Транзакция нөмірі
                        </th>
                        <th className='data-table-head-tr-th text-center' scope='col'>
                          Пікір мен баға
                        </th>
                        <th className='data-table-head-tr-th text-center' scope='col'>
                          Брондаумен әрекеттер
                        </th>
                      </tr>
                    </thead>

                    {/* data table ― body */}
                    <tbody>
                      {response?.data?.rows?.map((data) => (
                        <tr className='data-table-body-tr' key={uniqueId()}>
                          <td className='data-table-body-tr-td'>
                            {arrayToCommaSeparatedText(data?.booking_dates?.map(
                              (date) => (date.split('T')[0])
                            ))}
                          </td>
                          <td className='data-table-body-tr-td text-center'>
                            <Tag
                              className='w-[100px] text-center uppercase'
                              color={bookingStatusAsResponse(data?.booking_status).color}
                            >
                              {bookingStatusAsResponse(data?.booking_status).level}
                            </Tag>
                          </td>
                          <td className='data-table-body-tr-td'>
                            {data?.booking_by?.fullName}
                          </td>
                          <td className='data-table-body-tr-td'>
                            {displayText(data?.room?.room_name)}
                          </td>
                          <td className={`data-table-body-tr-td text-center font-semibold ${data?.booking_status === 'cancel' || data?.booking_status === 'rejected' ? 'text-gray-400 line-through' : 'text-green-600'}`}>
                            {`$ ${((data?.booking_status === 'cancel' || data?.booking_status === 'rejected' ? 0 : (data?.booking_dates?.length || 0)) * (Number(data?.room?.room_price) || 0)).toFixed(2)}`}
                          </td>
                          <td className='data-table-body-tr-td text-center'>
                            <span className='text-xs font-mono'>
                              {data?.upi_id || 'Көрсетілмеген'}
                            </span>
                          </td>
                          <td className='data-table-body-tr-td text-center'>
                            <span className='text-xs font-mono'>
                              {data?.transaction_id || 'Көрсетілмеген'}
                            </span>
                          </td>
                          <Tooltip
                            title={data?.reviews?.message}
                            placement='top'
                            trigger='hover'
                          >
                            <td className='data-table-body-tr-td text-center'>
                              {data?.reviews ? (
                                <Rate value={data?.reviews?.rating} disabled />
                              ) : 'Көрсетілмеген'}
                            </td>
                          </Tooltip>
                          <td className='data-table-body-tr-td !px-0 text-center'>
                            {data?.booking_status !== 'cancel' &&
                            data?.booking_status !== 'rejected' &&
                            data?.booking_status !== 'in-reviews' &&
                            data?.booking_status !== 'completed' ? (
                              <Button
                                className='inline-flex items-center !px-2'
                                type='primary'
                                onClick={() => setStatusUpdateModal((prevState) => ({
                                  ...prevState, open: true, roomId: data?.id, status: data?.booking_status
                                }))}
                              >
                                Күйін өзгерту
                              </Button>
                              ) : 'Әрекет қолжетімсіз'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </Skeleton>
        )}
      </div>

      {/* booking list ― pagination */}
      {response?.data?.total_page > 1 && (
        <Pagination
          className='my-5'
          onChange={(e) => setQuery((prevState) => ({ ...prevState, page: e }))}
          total={response?.data?.total_page * 10}
          current={response?.data?.current_page}
        />
      )}

      {/* room status update modal component */}
      {statusUpdateModal?.open && (
        <RoomStatusUpdateModal
          statusUpdateModal={statusUpdateModal}
          setStatusUpdateModal={setStatusUpdateModal}
          setFetchAgain={setFetchAgain}
        />
      )}
    </div>
  );
}

export default Orders;
