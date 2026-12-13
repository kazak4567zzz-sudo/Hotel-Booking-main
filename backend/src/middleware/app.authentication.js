
const jwt = require('jsonwebtoken');
const { errorResponse } = require('../configs/app.response');
const User = require('../models/user.model');

// TODO: Middleware for detect authenticated logging user
exports.isAuthenticatedUser = async (req, res, next) => {
  try {
    // get access token form authorization headers
    const { authorization } = req.headers;

    if (!authorization) {
      return res.status(403).json(errorResponse(
        3,
        'КІРУГЕ ТЫЙЫМ САЛЫНҒАН',
        'Жүйеге кіру қажет'
      ));
    }

    // split token from authorization header
    const token = authorization.split(' ')[1];

    // verify token
    jwt.verify(token, process.env.JWT_SECRET_KEY, async (err, dec) => {
      if (err) {
        return res.status(404).json(errorResponse(
          11,
          'СЕАНС ЖАРАМСЫЗ',
          'Сеанс мерзімі өткен немесе жарамсыз. Жүйеге қайта кіріңіз.'
        ));
      }

      // check if user exists
      const user = await User.findById(dec.id);

      if (!user) {
        return res.status(404).json(errorResponse(
          4,
          'БЕЛГІСІЗ СҰРАНЫС',
          'Авторизация деректері жоқ немесе жарамсыз'
        ));
      }

      // check if user is logged in
      if (user.status === 'login') {
        req.user = user;
        next();
      } else {
        return res.status(401).json(errorResponse(
          1,
          'СӘТСІЗ',
          'Жалғастыру үшін аккаунтқа кіріңіз'
        ));
      }
    });
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};

// TODO: Middleware for login user JWT refresh-token validate
exports.isRefreshTokenValid = async (req, res, next) => {
  try {
    // get refresh token form authorization headers
    const { authorization } = req.headers;

    if (!authorization) {
      return res.status(403).json(errorResponse(
        3,
        'КІРУГЕ ТЫЙЫМ САЛЫНҒАН',
        'Жүйеге кіру қажет'
      ));
    }

    // split token from authorization header
    const token = authorization.split(' ')[1];

    // verify token
    jwt.verify(token, process.env.JWT_REFRESH_TOKEN_SECRET_KEY, async (err, dec) => {
      if (err) {
        return res.status(404).json(errorResponse(
          11,
          'СЕАНС ЖАРАМСЫЗ',
          'Сеанс мерзімі өткен немесе жарамсыз. Жүйеге қайта кіріңіз.'
        ));
      }

      // check if user exists
      const user = await User.findById(dec.id);

      if (!user) {
        return res.status(404).json(errorResponse(
          4,
          'БЕЛГІСІЗ СҰРАНЫС',
          'Авторизация деректері жоқ немесе жарамсыз'
        ));
      }

      // check if user is logged in
      if (user.status === 'login') {
        req.user = user;
        next();
      } else {
        return res.status(401).json(errorResponse(
          1,
          'СӘТСІЗ',
          'Жалғастыру үшін аккаунтқа кіріңіз'
        ));
      }
    });
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};

// TODO: Middleware for check user is admin
exports.isAdmin = async (req, res, next) => {
  try {
    // get user from requested user
    const { user } = req;

    if (!user) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Пайдаланушы табылмады'
      ));
    }

    // check user status is admin
    if (user.role === 'admin') {
      next();
    } else {
      return res.status(406).json(errorResponse(
        6,
        'КІРУГЕ РҰҚСАТ ЖОҚ',
        'Бұл бетке немесе ресурсқа кіруге рұқсат жоқ'
      ));
    }
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};

// TODO: Middleware for check user is blocked
exports.isBlocked = async (req, res, next) => {
  try {
    // get user from requested user
    const { user } = req;

    if (!user) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Пайдаланушы табылмады'
      ));
    }

    // check user status is blocked
    if (user.role !== 'blocked') {
      next();
    } else {
      return res.status(406).json(errorResponse(
        6,
        'КІРУГЕ РҰҚСАТ ЖОҚ',
        'Бұл бетке немесе ресурсқа кіруге рұқсат жоқ'
      ));
    }
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};
