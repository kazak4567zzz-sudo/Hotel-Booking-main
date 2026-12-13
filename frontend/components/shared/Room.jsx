import displayText from '../../utils/displayText';

import Link from 'next/link';
import React from 'react';

function Room({ room }) {
  return (
    <article className='room'>
      <div className='img-container'>
        <img
          src={room?.room_images[0]?.url || '/img/jpeg/room-1.jpeg'}
          alt="Бір кісілік нөмір"
        />

        <div className='price-top'>
          <h6>{`$ ${room?.room_price}`}</h6>
          <p>тәулігіне</p>
        </div>

        <Link
          className='btn-primary room-link'
          href={`/rooms/${room?.room_slug}`}
        >
          Таңдаулы
        </Link>
      </div>

      <p className='room-info'>
        {displayText(room?.room_name)}
      </p>
    </article>
  );
}

export default Room;
