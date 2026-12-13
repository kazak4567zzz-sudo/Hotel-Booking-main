
const { successResponse, errorResponse } = require('../configs/app.response');

function defaultController(_req, res) {
  try {
    res.status(200).json(successResponse(
      0,
      'СӘТТІ',
      'Қонақүй нөмірлерін брондау жүйесінің API қызметіне қош келдіңіз'
    ));
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
}

module.exports = defaultController;
