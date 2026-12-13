import displayText from '../../utils/displayText';

import { Button, Modal } from 'antd';
import axios from 'axios';
import getConfig from 'next/config';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { v4 as uniqueId } from 'uuid';
import Banner from '../../components/home/Banner';
import MainLayout from '../../components/layout';
import StyledHero from '../../components/rooms/StyledHero';
import Loading from '../../components/shared/Loading';
import OrderPlaceModal from '../../components/utilities/OrderPlaceModal';
import RoomReviewList from '../../components/utilities/RoomReviewList';
import ReviewAddModal from '../../components/utilities/ReviewAddModal';
import useFetchData from '../../hooks/useFetchData';
import { getSessionToken, getSessionUser } from '../../utils/authentication';
import notificationWithIcon from '../../utils/notification';

const { publicRuntimeConfig } = getConfig();

function RoomPreview(props) {
  const [bookingModal, setBookingModal] = useState({ open: false, roomId: null });
  const [addReviewModal, setAddReviewModal] = useState({ open: false, bookingId: null });
  const [fetchAgain, setFetchAgain] = useState(false);
  const token = getSessionToken();
  const user = getSessionUser();
  const router = useRouter();

  // Fetch user bookings to check if they have an active `in-reviews` booking for this room
  const [bookingsLoading, bookingsError, bookingsResponse] = useFetchData(
    user && token ? `/api/v1/get-user-booking-orders?limit=100` : null,
    fetchAgain
  );

  // Find if there is an 'in-reviews' booking for the current room
  const pendingReviewBooking = bookingsResponse?.rows?.find(
    (b) => b?.room?.id === props?.room?.data?.id && b?.booking_status === 'in-reviews'
  );

  // function to handle place booking order
  const handleOrder = () => {
    if (!token && !user) {
      notificationWithIcon('error', 'ҚАТЕ', 'Брондау үшін алдымен тіркеліңіз немесе аккаунтқа кіріңіз.');
      router.push('/auth/login');
    } else if (!user?.verified) {
      Modal.warning({
        title: 'Электрондық поштаны растау қажет',
        content: 'Нөмірді брондау үшін электрондық поштаңызды растаңыз.',
        okText: 'Жеке кабинетке өту',
        onOk() {
          router.push('/profile?tab=my-profile');
        }
      });
    } else {
      setBookingModal((prevState) => (
        { ...prevState, open: true, roomId: props?.room?.data?.id }
      ));
    }
  };

  return (
    <>
      <MainLayout title="Beach Resort — Нөмір туралы">
        {!props?.room && !props?.error ? (
          <Loading />
        ) : props?.error ? (
          <div className='error'>
            <h3>{props?.error?.message || 'Мұндай нөмір табылмады!'}</h3>
            <Link className='btn-primary' href='/rooms'>
              Нөмірлерге оралу
            </Link>
          </div>
        ) : (
          <>
            <StyledHero>
              <Banner title={displayText(props?.room?.data?.room_name) || 'Нөмір туралы'}>
                <Link className='btn-primary' href='/rooms'>
                  Нөмірлерге оралу
                </Link>
              </Banner>
            </StyledHero>

            <section className='single-room'>
              <div className='single-room-images'>
                {props?.room?.data?.room_images?.map((item) => (
                  <img
                    key={uniqueId()}
                    src={item?.url}
                    alt={item?.url || 'room-details-img'}
                  />
                ))}
              </div>

              <div className='single-room-info'>
                <article className='desc'>
                  <h3>Сипаттамасы:</h3>
                  <p>{displayText(props?.room?.data?.room_description)}</p>
                </article>

                <article className='info'>
                  <h3>Мәліметтер:</h3>
                  <h6>
                    {`Бағасы: $ ${props?.room?.data?.room_price}`}
                  </h6>
                  <h6>
                    {`Ауданы: ${props?.room?.data?.room_size} шаршы фут`}
                  </h6>
                  <h6>
                    Сыйымдылығы:
                    {' '}
                    {props?.room?.data?.room_capacity > 1
                      ? `${props?.room?.data?.room_capacity} адам`
                      : `${props?.room?.data?.room_capacity} адам`}
                  </h6>
                  <h6>{props?.room?.data?.allow_pets ? 'Үй жануарларымен келуге болады' : 'Үй жануарларымен келуге болмайды'}</h6>
                  <h6>{props?.room?.data?.provide_breakfast && 'Тегін таңғы ас кіреді'}</h6>

                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '20px' }}>
                    {props?.room?.data?.room_status === 'available' ? (
                      <Button
                        className='btn-primary'
                        type='default'
                        size='large'
                        onClick={handleOrder}
                      >
                        Нөмірді брондау
                      </Button>
                    ) : (
                      <Button
                        className='btn-primary'
                        type='default'
                        size='large'
                        disabled
                      >
                        Нөмір бос емес. Брондау мүмкін емес
                      </Button>
                    )}

                    {pendingReviewBooking && (
                      <Button
                        className='btn-primary'
                        style={{ backgroundColor: '#722ed1', borderColor: '#722ed1', color: '#fff' }}
                        type='primary'
                        size='large'
                        onClick={() => setAddReviewModal({
                          open: true,
                          bookingId: pendingReviewBooking.id
                        })}
                      >
                        Пікір жазу
                      </Button>
                    )}
                  </div>
                </article>
              </div>

              {/* room reviews list */}
              <div className='single-room-images'>
                {props?.room?.data?.id && (
                  <RoomReviewList 
                    roomId={props?.room?.data?.id} 
                    fetchAgain={fetchAgain} 
                    setFetchAgain={setFetchAgain} 
                  />
                )}
              </div>
            </section>
          </>
        )}
      </MainLayout>

      {/* room booking order place modal */}
      {bookingModal.open && (
        <OrderPlaceModal
          bookingModal={bookingModal}
          setBookingModal={setBookingModal}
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

export async function getServerSideProps(ctx) {
  try {
    // Fetch data from the server-side API
    const serverUrl = process.env.API_SERVER_BASE_URL || publicRuntimeConfig.API_BASE_URL;
    const response = await axios.get(
      `${serverUrl}/api/v1/get-room-by-id-or-slug-name/${ctx.query.slug}`
    );
    const room = response?.data?.result;

    return {
      props: {
        room,
        error: null
      }
    };
  } catch (err) {
    return {
      props: {
        room: null,
        error: { message: err?.response?.data?.result?.error || 'Сервермен байланысу мүмкін болмады. Кейінірек қайталап көріңіз.' }
      }
    };
  }
}

export default RoomPreview;
