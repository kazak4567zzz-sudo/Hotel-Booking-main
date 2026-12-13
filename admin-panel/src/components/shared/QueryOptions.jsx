import { SearchOutlined } from '@ant-design/icons';
import { Input, Select } from 'antd';
import React from 'react';

function QueryOptions({ query, setQuery, disabledSearch }) {
  return (
    <div className='flex flex-col items-center justify-between space-x-0 space-y-2 sm:flex-row sm:space-x-2 sm:space-y-0'>
      <Input
        className='space-x-4'
        onChange={(e) => setQuery((prevState) => ({ ...prevState, search: e.target.value }))}
        placeholder='Іздеу үшін мәтін енгізіңіз...'
        prefix={<SearchOutlined />}
        disabled={disabledSearch}
        value={query.search}
        size='large'
        allowClear
      />

      <Select
        className='w-full sm:w-[240px]'
        onChange={(value) => setQuery((prevState) => ({ ...prevState, rows: value }))}
        placeholder='— жолдар саны —'
        defaultValue={query.rows}
        size='large'
      >
        <Select.Option value='05'>5 жол</Select.Option>
        <Select.Option value='10'>10 жол</Select.Option>
        <Select.Option value='20'>20 жол</Select.Option>
        <Select.Option value='30'>30 жол</Select.Option>
        <Select.Option value='40'>40 жол</Select.Option>
        <Select.Option value='50'>50 жол</Select.Option>
      </Select>

      <Select
        className='w-full sm:w-[240px]'
        onChange={(value) => setQuery((prevState) => ({ ...prevState, sort: value }))}
        placeholder='— сұрыптау тәртібі —'
        defaultValue={query.sort}
        size='large'
      >
        <Select.Option value='asce'>Өсу ретімен</Select.Option>
        <Select.Option value='desc'>Кему ретімен</Select.Option>
      </Select>
    </div>
  );
}

export default React.memo(QueryOptions);
