import { Button, Result } from 'antd';
import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  window.document.title = 'Beach Resort — Қате';

  return (
    <div className='h-screen flex flex-col items-center justify-center'>
      <Result
        className='font-text-font font-medium'
        status='404'
        title='404 — Бет табылмады!'
        subTitle='Кешіріңіз, сіз іздеген бет жоқ.'
        extra={(
          <Link to='/'>
            <Button
              type='primary'
              shape='round'
              size='large'
            >
              Басты бетке оралу
            </Button>
          </Link>
        )}
      />
    </div>
  );
}

export default NotFound;
