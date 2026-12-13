
const fs = require('fs');
const appRoot = require('app-root-path');
const { errorResponse, successResponse } = require('../configs/app.response');
const User = require('../models/user.model');
const logger = require('../middleware/winston.logger');
const MyQueryHelper = require('../configs/api.feature');

// TODO: Controller for get user info
exports.getUser = async (req, res) => {
  try {
    const { user } = req;

    if (!user) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Пайдаланушы табылмады'
      ));
    }

    res.status(200).json(successResponse(
      0,
      'СӘТТІ',
      'Пайдаланушы мәліметтері жүктелді',
      {
        userName: user.userName,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        avatar: process.env.APP_BASE_URL + user.avatar,
        gender: user.gender,
        dob: user.dob,
        address: user.address,
        role: user.role,
        verified: user.verified,
        status: user.status,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      }
    ));
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};

// TODO: Controller for get user info using id by admin
exports.getUserById = async (req, res) => {
  try {
    // check if user exists
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Пайдаланушы табылмады'
      ));
    }

    res.status(200).json(successResponse(
      0,
      'СӘТТІ',
      'Пайдаланушы мәліметтері жүктелді',
      {
        id: user._id,
        userName: user.userName,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        avatar: process.env.APP_BASE_URL + user.avatar,
        gender: user.gender,
        dob: user.dob,
        address: user.address,
        role: user.role,
        verified: user.verified,
        status: user.status,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      }
    ));
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};

// TODO: Controller for update user info
exports.updateUser = async (req, res) => {
  try {
    const { user } = req;
    const {
      fullName, phone, gender, dob, address
    } = req.body;

    if (!user) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Пайдаланушы табылмады'
      ));
    }

    if (fullName && phone && gender && dob && address) {
      // update user info & save database
      const updatedUser = await User.findByIdAndUpdate(
        user._id,
        {
          fullName, phone, gender, dob, address
        },
        { runValidators: true, new: true }
      );

      res.status(200).json(successResponse(
        0,
        'СӘТТІ',
        'Пайдаланушы мәліметтері жаңартылды',
        {
          userName: updatedUser.userName,
          fullName: updatedUser.fullName,
          email: updatedUser.email,
          phone: updatedUser.phone,
          avatar: process.env.APP_BASE_URL + updatedUser.avatar,
          gender: updatedUser.gender,
          dob: updatedUser.dob,
          address: updatedUser.address,
          role: updatedUser.role,
          verified: updatedUser.verified,
          status: updatedUser.status,
          createdAt: updatedUser.createdAt,
          updatedAt: updatedUser.updatedAt
        }
      ));
    } else {
      // check if fullName is empty
      if (!fullName) {
        return res.status(400).json(errorResponse(
          1,
          'СӘТСІЗ',
          'Аты-жөніңізді енгізіңіз'
        ));
      }
      // check if phone is empty
      if (!phone) {
        return res.status(400).json(errorResponse(
          1,
          'СӘТСІЗ',
          'Телефон нөмірін енгізіңіз'
        ));
      }
      // check if gender is empty
      if (!gender) {
        return res.status(400).json(errorResponse(
          1,
          'СӘТСІЗ',
          'Жынысын таңдаңыз'
        ));
      }
      // check if address is empty
      if (!address) {
        return res.status(400).json(errorResponse(
          1,
          'СӘТСІЗ',
          'Мекенжайды енгізіңіз'
        ));
      }
    }
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};

// TODO: Controller for update user avatar/image
exports.avatarUpdate = async (req, res) => {
  try {
    const { user, file } = req;

    if (!user) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Пайдаланушы табылмады'
      ));
    }

    if (file) {
      // if find to delete user old avatar
      if (user?.avatar?.includes('/uploads/users')) {
        fs.unlink(`${appRoot}/public/${user.avatar}`, (err) => {
          if (err) { logger.error(err); }
        });
      }

      // update user info & save database
      const updatedUser = await User.findByIdAndUpdate(
        user._id,
        { avatar: `/uploads/users/${file.filename}` },
        { runValidators: true, new: true }
      );

      res.status(200).json(successResponse(
        0,
        'СӘТТІ',
        'Профиль суреті жаңартылды',
        {
          userName: updatedUser.userName,
          fullName: updatedUser.fullName,
          email: updatedUser.email,
          phone: updatedUser.phone,
          avatar: process.env.APP_BASE_URL + updatedUser.avatar,
          gender: updatedUser.gender,
          dob: updatedUser.dob,
          address: updatedUser.address,
          role: updatedUser.role,
          verified: updatedUser.verified,
          status: updatedUser.status,
          createdAt: updatedUser.createdAt,
          updatedAt: updatedUser.updatedAt
        }
      ));
    } else {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Профиль суретін жүктеңіз'
      ));
    }
  } catch (error) {
    // if any error delete uploaded avatar image
    if (req?.file?.filename) {
      fs.unlink(`${appRoot}/public/uploads/users/${req.file.filename}`, (err) => {
        if (err) { logger.error(err); }
      });
    }

    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};

// TODO: Controller for delete user also database
exports.deleteUser = async (req, res) => {
  try {
    const { user } = req;

    if (!user) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Пайдаланушы табылмады'
      ));
    }

    // delete user form database
    await User.findByIdAndDelete(user.id);

    // user avatar image delete if available
    if (user?.avatar) {
      const userAvatar = user.avatar.includes('/uploads/users');

      if (userAvatar) {
        fs.unlink(`${appRoot}/public${user.avatar}`, (err) => {
          if (err) {
            logger.error(err.message);
          }
        });
      }
    }

    res.status(200).json(successResponse(
      0,
      'СӘТТІ',
      'Пайдаланушы дерекқордан жойылды'
    ));
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};

// TODO: Controller for delete user using id by admin
exports.deleteUserById = async (req, res) => {
  try {
    // check if user exists
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Пайдаланушы табылмады'
      ));
    }

    if (req?.user?.id?.toString() === req.params.id) {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Өз аккаунтыңызды жоя алмайсыз'
      ));
    }

    // delete user form database
    await User.findByIdAndDelete(user.id);

    // user avatar image delete if available
    if (user?.avatar) {
      const userAvatar = user.avatar.includes('/uploads/users');

      if (userAvatar) {
        fs.unlink(`${appRoot}/public${user.avatar}`, (err) => {
          if (err) {
            logger.error(err.message);
          }
        });
      }
    }

    res.status(200).json(successResponse(
      0,
      'СӘТТІ',
      'Пайдаланушы дерекқордан жойылды'
    ));
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};

// TODO: Controller for get users list for admin
exports.getUsersList = async (req, res) => {
  try {
    const { user } = req;

    if (!user) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Пайдаланушы табылмады'
      ));
    }

    // finding all users data from database
    const users = await User.find();

    if (!users) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Пайдаланушылар табылмады'
      ));
    }

    // filtering users based on different types query
    const userQuery = new MyQueryHelper(User.find(), req.query).search('fullName').sort().paginate();
    const findUsers = await userQuery.query;

    const mappedUsers = findUsers?.map((data) => ({
      id: data._id,
      userName: data.userName,
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      avatar: process.env.APP_BASE_URL + data.avatar,
      gender: data.gender,
      dob: data.dob,
      address: data.address,
      role: data.role,
      verified: data.verified,
      status: data.status,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt
    }));

    res.status(200).json(successResponse(
      0,
      'СӘТТІ',
      'Пайдаланушылар тізімі жүктелді',
      {
        rows: mappedUsers,
        total_rows: users.length,
        response_rows: findUsers.length,
        total_page: req?.query?.keyword ? Math.ceil(findUsers.length / req.query.limit) : Math.ceil(users.length / req.query.limit),
        current_page: req?.query?.page ? parseInt(req.query.page, 10) : 1
      }
    ));
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};

// TODO: Controller for blockedUser user by admin
exports.blockedUser = async (req, res) => {
  try {
    // check if user exists
    const user = await User.findById(req.params.id);

    if (req?.user?._id?.toString() === req.params.id) {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Өзіңізді бұғаттай алмайсыз'
      ));
    }

    if (!user) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Пайдаланушы табылмады'
      ));
    }

    if (user.status === 'blocked') {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Пайдаланушы бұрын бұғатталған'
      ));
    }

    // update user status & updateAt time
    const blockedUser = await User.findByIdAndUpdate(
      user._id,
      { status: 'blocked', updatedAt: Date.now() },
      { new: true }
    );

    res.status(200).json(successResponse(
      0,
      'СӘТТІ',
      'Пайдаланушы бұғатталды',
      {
        userName: blockedUser.userName,
        fullName: blockedUser.fullName,
        email: blockedUser.email,
        phone: blockedUser.phone,
        avatar: process.env.APP_BASE_URL + blockedUser.avatar,
        gender: blockedUser.gender,
        dob: blockedUser.dob,
        address: blockedUser.address,
        role: blockedUser.role,
        verified: blockedUser.verified,
        status: blockedUser.status,
        createdAt: blockedUser.createdAt,
        updatedAt: blockedUser.updatedAt
      }
    ));
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};

// TODO: Controller for unblockedUser user by admin
exports.unblockedUser = async (req, res) => {
  try {
    // check if user exists
    const user = await User.findById(req.params.id);

    if (req?.user?._id?.toString() === req.params.id) {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Өз бұғаттауыңызды ала алмайсыз'
      ));
    }

    if (!user) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Пайдаланушы табылмады'
      ));
    }

    if (user.status !== 'blocked') {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Пайдаланушы бұғатталмаған'
      ));
    }

    // update user status & updateAt time
    const unblockedUser = await User.findByIdAndUpdate(
      user._id,
      { status: 'logout', updatedAt: Date.now() },
      { new: true }
    );

    res.status(200).json(successResponse(
      0,
      'СӘТТІ',
      'Пайдаланушының бұғаттауы алынды',
      {
        userName: unblockedUser.userName,
        fullName: unblockedUser.fullName,
        email: unblockedUser.email,
        phone: unblockedUser.phone,
        avatar: process.env.APP_BASE_URL + unblockedUser.avatar,
        gender: unblockedUser.gender,
        dob: unblockedUser.dob,
        address: unblockedUser.address,
        role: unblockedUser.role,
        verified: unblockedUser.verified,
        status: unblockedUser.status,
        createdAt: unblockedUser.createdAt,
        updatedAt: unblockedUser.updatedAt
      }
    ));
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};
