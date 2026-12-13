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

export const roomStatusAsResponse = (status) => {
  if (status === 'available') {
    return {
      color: '#87d068',
      level: 'БОС'
    };
  }
  if (status === 'unavailable') {
    return {
      color: '#f55000',
      level: 'ҚОЛЖЕТІМСІЗ'
    };
  }
  if (status === 'booked') {
    return {
      color: '#2db7f5',
      level: 'БРОНДАЛҒАН'
    };
  }
  return {
    color: 'default',
    level: 'БЕЛГІСІЗ'
  };
};

export const roomTypeAsColor = (type) => {
  if (type === 'single') {
    return 'purple';
  }
  if (type === 'couple') {
    return 'magenta';
  }
  if (type === 'family') {
    return 'volcano';
  }
  if (type === 'presidential') {
    return 'geekblue';
  }
  return 'default';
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
