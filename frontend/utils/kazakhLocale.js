import kkKZ from 'antd/locale/kk_KZ';

const kazakhLocale = {
  ...kkKZ,
  Modal: { okText: 'Растау', cancelText: 'Бас тарту', justOkText: 'Түсінікті' },
  Popconfirm: { okText: 'Растау', cancelText: 'Бас тарту' },
  Image: { ...kkKZ.Image, preview: 'Алдын ала көру' }
};

export const bookingCalendarLocale = {
  name: 'gregorian_kk',
  months: [
    ['Қаңтар', 'Қаң'], ['Ақпан', 'Ақп'], ['Наурыз', 'Нау'],
    ['Сәуір', 'Сәу'], ['Мамыр', 'Мам'], ['Маусым', 'Мау'],
    ['Шілде', 'Шіл'], ['Тамыз', 'Там'], ['Қыркүйек', 'Қыр'],
    ['Қазан', 'Қаз'], ['Қараша', 'Қар'], ['Желтоқсан', 'Жел']
  ],
  weekDays: [
    ['Сенбі', 'Сб'], ['Жексенбі', 'Жс'], ['Дүйсенбі', 'Дс'],
    ['Сейсенбі', 'Сс'], ['Сәрсенбі', 'Ср'], ['Бейсенбі', 'Бс'], ['Жұма', 'Жм']
  ],
  digits: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
  meridiems: [['Түске дейін', 'тд'], ['Түстен кейін', 'тк']]
};

export default kazakhLocale;
