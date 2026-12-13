
import React from 'react';

function Loading() {
  return (
    <div className='loading'>
      <img
        src='/images/gif/loading-arrow.gif'
        alt="Жүктелу белгісі"
      />
      <h4>Деректер жүктелуде...</h4>
    </div>
  );
}

export default Loading;
