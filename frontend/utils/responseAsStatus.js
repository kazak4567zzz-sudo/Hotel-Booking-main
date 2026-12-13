
export const userStatusAsResponse = (status) => {
  if (status === 'register') {
    return {
      color: '#108ee9',
      level: 'ТІРКЕЛГЕН'
    };
  }
  if (status === 'login') {
    return {
      color: '#87d068',
      level: 'ЖҮЙЕГЕ КІРГЕН'
    };
  }
  if (status === 'logout') {
    return {
      color: '#2db7f5',
      level: 'ЖҮЙЕДЕН ШЫҚҚАН'
    };
  }
  if (status === 'blocked') {
    return {
      color: '#f55000',
      level: 'БҰҒАТТАЛҒАН'
    };
  }
  return {
    color: 'default',
    level: 'БЕЛГІСІЗ'
  };
};

export const bookingStatusAsResponse = (status) => {
  if (status === 'pending') {
    return {
      color: 'blue',
      level: 'КҮТІЛУДЕ'
    };
  }
  if (status === 'cancel') {
    return {
      color: 'volcano',
      level: 'БАС ТАРТЫЛҒАН'
    };
  }
  if (status === 'approved') {
    return {
      color: 'lime',
      level: 'РАСТАЛҒАН'
    };
  }
  if (status === 'rejected') {
    return {
      color: 'red',
      level: 'ҚАБЫЛДАНБАҒАН'
    };
  }
  if (status === 'in-reviews') {
    return {
      color: 'purple',
      level: 'ПІКІР КҮТІЛУДЕ'
    };
  }
  if (status === 'completed') {
    return {
      color: 'green',
      level: 'АЯҚТАЛҒАН'
    };
  }
  return {
    color: 'default',
    level: 'БЕЛГІСІЗ'
  };
};
