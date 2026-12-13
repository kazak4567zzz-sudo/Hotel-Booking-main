
const fs = require('fs');
const crypto = require('crypto');
const appRoot = require('app-root-path');
const User = require('../models/user.model');
const logger = require('../middleware/winston.logger');
const { errorResponse, successResponse } = require('../configs/app.response');
const loginResponse = require('../configs/login.response');
const sendEmail = require('../configs/send.mail');

// TODO: Controller for registration new user
exports.register = async (req, res) => {
  try {
    const {
      userName, fullName, email, phone, password, dob, address, gender, role
    } = req.body;

    if (userName && fullName && email && password && dob && address) {
      // check if date of birth is in the future
      if (new Date(dob) > new Date()) {
        // delete uploaded avatar image
        if (req?.file?.filename) {
          fs.unlink(`${appRoot}/public/uploads/users/${req.file.filename}`, (err) => {
            if (err) { logger.error(err); }
          });
        }

        return res.status(400).json(errorResponse(
          1,
          'СӘТСІЗ',
          'Туған күн болашақ күн болмауы керек'
        ));
      }

      // check if userName, email or phone already exists
      const findUserName = await User.findOne({ userName });
      const findEmail = await User.findOne({ email });
      const findPhone = await User.findOne({ phone });

      if (findUserName) {
        // delete uploaded avatar image
        if (req?.file?.filename) {
          fs.unlink(`${appRoot}/public/uploads/users/${req.file.filename}`, (err) => {
            if (err) { logger.error(err); }
          });
        }

        return res.status(409).json(errorResponse(
          9,
          'БҰРЫННАН БАР',
          'Бұл пайдаланушы аты бос емес'
        ));
      }

      if (findEmail) {
        // delete uploaded avatar image
        if (req?.file?.filename) {
          fs.unlink(`${appRoot}/public/uploads/users/${req.file.filename}`, (err) => {
            if (err) { logger.error(err); }
          });
        }

        return res.status(409).json(errorResponse(
          9,
          'БҰРЫННАН БАР',
          'Бұл электрондық пошта бұрын тіркелген'
        ));
      }

      if (findPhone) {
        // delete uploaded avatar image
        if (req?.file?.filename) {
          fs.unlink(`${appRoot}/public/uploads/users/${req.file.filename}`, (err) => {
            if (err) { logger.error(err); }
          });
        }

        return res.status(409).json(errorResponse(
          9,
          'БҰРЫННАН БАР',
          'Бұл телефон нөмірі бұрын тіркелген'
        ));
      }

      // create new user and store in database
      const user = await User.create({
        userName,
        fullName,
        email,
        phone,
        password,
        avatar: req.file ? `/uploads/users/${req.file.filename}` : '/avatar.png',
        gender,
        dob,
        address,
        role: req.user?.role === 'admin' && role === 'admin' ? 'admin' : 'user'
      });

      // success response with register new user
      res.status(201).json(successResponse(
        0,
        'СӘТТІ',
        'Пайдаланушы тіркелді',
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
    } else {
      // delete uploaded avatar image
      if (req?.file?.filename) {
        fs.unlink(`${appRoot}/public/uploads/users/${req.file.filename}`, (err) => {
          if (err) { logger.error(err); }
        });
      }

      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Барлық міндетті өрістерді толтырыңыз'
      ));
    }
  } catch (error) {
    console.error('Registration Error:', error);
    // delete uploaded avatar image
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

// TODO: Controller for login existing user
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const { loginType } = req.query;

    // check if email or password is empty
    if (!email || !password) {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Электрондық пошта мен құпиясөзді енгізіңіз'
      ));
    }

    // check user already exists
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Пайдаланушы табылмады'
      ));
    }

    // if query loginType is "admin"
    if (loginType === 'admin') {
      if (user.role !== 'admin') {
        return res.status(406).json(errorResponse(
          6,
          'КІРУГЕ РҰҚСАТ ЖОҚ',
          'Бұл бетке немесе ресурсқа кіруге рұқсат жоқ'
        ));
      }
    }

    // check if user is "blocked"
    if (user.status === 'blocked') {
      return res.status(406).json(errorResponse(
        6,
        'КІРУГЕ РҰҚСАТ ЖОҚ',
        'Бұл бетке немесе ресурсқа кіруге рұқсат жоқ'
      ));
    }

    // check password matched
    const isPasswordMatch = await user.comparePassword(password);
    if (!isPasswordMatch) {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Электрондық пошта немесе құпиясөз қате'
      ));
    }

    // update user status & updateAt time
    const logUser = await User.findByIdAndUpdate(
      user._id,
      { status: 'login', updatedAt: new Date() },
      { new: true }
    );

    // response user with JWT access token token
    loginResponse(res, logUser);
  } catch (error) {
    res.status(500).json(errorResponse(
      1,
      'СӘТСІЗ',
      error
    ));
  }
};

// TODO: Controller for logout user
exports.logoutUser = async (req, res) => {
  try {
    const { user } = req;

    if (!user) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Жалғастыру үшін аккаунтқа кіріңіз'
      ));
    }

    // update user status & updateAt time
    await User.findByIdAndUpdate(
      user._id,
      { status: 'logout', updatedAt: new Date() },
      { new: true }
    );

    // remove cookie
    res.clearCookie('AccessToken');

    // response user
    res.status(200).json(successResponse(
      0,
      'СӘТТІ',
      'Жүйеден шықтыңыз'
    ));
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};

// TODO: Controller for user forgot password
exports.forgotPassword = async (req, res) => {
  try {
    logger.info(`Forgot password request received for email: ${req.body.email}`);
    const user = await User.findOne({ email: req.body.email });

    if (!user) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Пайдаланушы табылмады'
      ));
    }

    // reset password token
    const resetToken = user.getResetPasswordToken();

    // save update user
    await user.save({ validateBeforeSave: false });

    // mailing data
    const url = `${process.env.CLIENT_URL || 'http://localhost:3034'}/auth/forgot-password/${resetToken}`;
    const subjects = 'Құпиясөзді қалпына келтіру';
    const message = 'Құпиясөзді қалпына келтіру үшін төмендегі сілтемені басыңыз. Бұл сұранысты жібермесеңіз, хатты елемеңіз.';
    const title = 'Құпиясөзді қалпына келтіру';

    // sending mail
    sendEmail(res, user, url, subjects, message, title);
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};

// TODO: Controller for user reset password
exports.resetPassword = async (req, res) => {
  try {
    if (req.params.token && req.body.password && req.body.confirmPassword) {
      // creating token crypto hash
      const resetPasswordToken = crypto
        .createHash('sha256')
        .update(req.params.token)
        .digest('hex');

      const user = await User.findOne({
        resetPasswordToken,
        resetPasswordExpire: { $gt: Date.now() }
      });

      if (!user) {
        return res.status(404).json(errorResponse(
          4,
          'БЕЛГІСІЗ СҰРАНЫС',
          'Құпиясөзді қалпына келтіру сілтемесі жарамсыз немесе мерзімі өткен'
        ));
      }

      if (req.body.password !== req.body.confirmPassword) {
        return res.status(400).json(errorResponse(
          1,
          'СӘТСІЗ',
          'Құпиясөздер сәйкес келмейді'
        ));
      }

      // reset user password in database
      user.password = req.body.password;
      user.resetPasswordToken = undefined;
      user.resetPasswordExpire = undefined;
      await user.save();

      res.status(200).json(successResponse(
        0,
        'СӘТТІ',
        'Құпиясөз қалпына келтірілді'
      ));
    } else {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Барлық міндетті өрістерді толтырыңыз'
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

// TODO: Controller for user change password
exports.changePassword = async (req, res) => {
  try {
    if (req.body.oldPassword && req.body.newPassword) {
      const { user } = req;

      if (!user) {
        return res.status(404).json(errorResponse(
          4,
          'БЕЛГІСІЗ СҰРАНЫС',
          'Пайдаланушы табылмады'
        ));
      }

      const { email } = user;
      const user2 = await User.findOne({ email }).select('+password');

      // check old password matched
      const isPasswordMatch = await user2.comparePassword(req.body.oldPassword.toString());
      if (!isPasswordMatch) {
        return res.status(400).json(errorResponse(
          1,
          'СӘТСІЗ',
          'Электрондық пошта немесе құпиясөз қате'
        ));
      }

      // change user password in database
      user.password = req.body.newPassword;
      await user.save();

      res.status(200).json(successResponse(
        0,
        'СӘТТІ',
        'Құпиясөз қалпына келтірілді'
      ));
    } else {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Барлық міндетті өрістерді толтырыңыз'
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

// TODO: Controller for user email verification link send
exports.sendEmailVerificationLink = async (req, res) => {
  try {
    const { user } = req;

    if (!user) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Пайдаланушы табылмады'
      ));
    }

    // check user already verified
    if (user.verified) {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Электрондық поштаңыз бұрын расталған'
      ));
    }

    // email verification token
    const verificationToken = user.getEmailVerificationToken();

    // save updated user
    await user.save({ validateBeforeSave: false });

    // mailing data
    const url = `${process.env.APP_SERVICE_URL}/api/v1/auth/verify-email/${verificationToken}`;
    const subjects = 'Электрондық поштаны растау';
    const message = 'Электрондық поштаны растау үшін төмендегі сілтемені басыңыз. Бұл сұранысты жібермесеңіз, хатты елемеңіз.';
    const title = 'Электрондық поштаны растау';

    // sending mail
    sendEmail(res, user, url, subjects, message, title);
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};

// TODO: Controller for user email verification
exports.emailVerification = async (req, res) => {
  try {
    if (req.params.token) {
      // creating token crypto hash
      const emailVerificationToken = crypto
        .createHash('sha256')
        .update(req.params.token)
        .digest('hex');

      const user = await User.findOne({
        emailVerificationToken,
        emailVerificationExpire: { $gt: Date.now() }
      });

      if (!user) {
        return res.status(404).json(errorResponse(
          4,
          'БЕЛГІСІЗ СҰРАНЫС',
          'Поштаны растау сілтемесі жарамсыз немесе мерзімі өткен'
        ));
      }

      // reset user password in database
      user.emailVerificationToken = undefined;
      user.emailVerificationExpire = undefined;
      user.verified = true;
      await user.save();

      res.status(200).send(`
        <html lang="kk">
          <body style="font-family: sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; background: #f0f2f5;">
            <div style="background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); text-align: center;">
              <h1 style="color: #28a745; margin-bottom: 16px;">✅ Пошта расталды!</h1>
              <p style="color: #555; margin-bottom: 24px;">Электрондық поштаңыз расталды. Енді аккаунтыңызға кіре аласыз.</p>
              <a href="${process.env.CLIENT_URL || 'http://localhost:3034'}/auth/login" style="background: #1a1a2e; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: bold;">Аккаунтқа кіру</a>
            </div>
          </body>
        </html>
      `);
    } else {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Барлық міндетті өрістерді толтырыңыз'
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

// TODO: Controller for user refresh-token
exports.refreshToken = async (req, res) => {
  try {
    const { user } = req;

    if (!user) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Пайдаланушы табылмады'
      ));
    }

    const accessToken = user.getJWTToken();
    const refreshToken = user.getJWTRefreshToken();

    // options for cookie
    const options = {
      expires: new Date(Date.now() + process.env.JWT_TOKEN_COOKIE_EXPIRES * 24 * 60 * 60 * 1000),
      httpOnly: true
    };

    res
      .status(200)
      .cookie('AccessToken', accessToken, options)
      .json(successResponse(
        0,
        'СӘТТІ',
        'Кіру сеансы жаңартылды',
        { accessToken, refreshToken }
      ));
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};
