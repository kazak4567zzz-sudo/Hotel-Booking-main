import { ConfigProvider } from 'antd';
import { DefaultSeo } from 'next-seo';
import { Provider, useSelector } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import dayjs from 'dayjs';
import SEO from '../next-seo.config';
import 'dayjs/locale/kk';
import kazakhLocale from '../utils/kazakhLocale';
import { persistor, store } from '../store';

import 'antd/dist/reset.css';
import '../styles/global.css';
import '../styles/premium.css';

dayjs.locale('kk');

function LoadApp({ Component, pageProps }) {
  const { theme } = useSelector((state) => state.app);

  return (
    <>
      <DefaultSeo {...SEO} />
      <ConfigProvider locale={kazakhLocale} theme={{ token: { ...theme, fontFamily: '"Noto Sans", Arial, sans-serif' } }}>
        <Component {...pageProps} />
      </ConfigProvider>
    </>
  );
}

function MyApp({ Component, pageProps }) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <LoadApp Component={Component} pageProps={pageProps} />
      </PersistGate>
    </Provider>
  );
}

export default MyApp;
