
import { Result } from 'antd';
import Link from 'next/link';
import React from 'react';

function ErrorPage() {
  return (
    <Result
      status='404'
      title="404 — Бет табылмады!"
      subTitle="Кешіріңіз, сіз іздеген бет жоқ."
      extra={(
        <Link className='btn-primary' href='/'>
          Басты бетке оралу
        </Link>
      )}
    />
  );
}

export default ErrorPage;
