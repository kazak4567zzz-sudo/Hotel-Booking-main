import { Card, Statistic } from 'antd';
import React from 'react';
import CountUp from 'react-countup';
import { useNavigate } from 'react-router-dom';

const formatter = (value) => <CountUp end={value} separator=',' />;
const gridStyle = { width: '25%', textAlign: 'center' };

function BookingCard({ loading, data }) {
  const navigate = useNavigate();

  return (
    <Card
      className='w-full cursor-pointer md:w-[49.5%]'
      onClick={() => navigate('/main/booking-orders')}
      title='Брондау мәліметтері:'
      loading={loading}
    >
      <Card.Grid style={gridStyle}>
        <Statistic
          className='whitespace-normal lg:whitespace-nowrap'
          title='Барлық брондаулар'
          formatter={formatter}
          value={data?.total_bookings || 0}
        />
      </Card.Grid>

      <Card.Grid style={gridStyle}>
        <Statistic
          className='whitespace-normal lg:whitespace-nowrap'
          title='Бас тартылған брондаулар'
          formatter={formatter}
          value={data?.cancel_bookings || 0}
        />
      </Card.Grid>

      <Card.Grid style={gridStyle}>
        <Statistic
          className='whitespace-normal lg:whitespace-nowrap'
          title='Күтілудегі брондаулар'
          formatter={formatter}
          value={data?.pending_bookings || 0}
        />
      </Card.Grid>

      <Card.Grid style={gridStyle}>
        <Statistic
          className='whitespace-normal lg:whitespace-nowrap'
          title='Расталған брондаулар'
          formatter={formatter}
          value={data?.approved_bookings || 0}
        />
      </Card.Grid>

      <Card.Grid style={gridStyle}>
        <Statistic
          className='whitespace-normal lg:whitespace-nowrap'
          title='Қабылданбаған брондаулар'
          formatter={formatter}
          value={data?.rejected_bookings || 0}
        />
      </Card.Grid>

      <Card.Grid style={gridStyle}>
        <Statistic
          className='whitespace-normal lg:whitespace-nowrap'
          title='Расталған брондаулар'
          formatter={formatter}
          value={data?.approved_bookings || 0}
        />
      </Card.Grid>

      <Card.Grid style={gridStyle}>
        <Statistic
          className='whitespace-normal lg:whitespace-nowrap'
          title='Пікір күтілетін брондаулар'
          formatter={formatter}
          value={data?.in_reviews_bookings || 0}
        />
      </Card.Grid>

      <Card.Grid style={gridStyle}>
        <Statistic
          className='whitespace-normal lg:whitespace-nowrap'
          title='Аяқталған брондаулар'
          formatter={formatter}
          value={data?.completed_bookings || 0}
        />
      </Card.Grid>
    </Card>
  );
}

export default BookingCard;
