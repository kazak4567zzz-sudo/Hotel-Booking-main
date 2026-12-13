
const Booking = require('../models/booking.model');
const Review = require('../models/review.modal');
const { errorResponse, successResponse } = require('../configs/app.response');
const MyQueryHelper = require('../configs/api.feature');

// TODO: controller for room review add
exports.roomReviewAdd = async (req, res) => {
  try {
    const { rating, message } = req.body;

    // check `rating` filed exits
    if (!rating) {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Баға қою қажет'
      ));
    }

    // check `message` filed exits
    if (!message) {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Пікір жазу қажет'
      ));
    }

    // finding by a booking by id
    let myBooking = null;

    if ((req.params.id)) {
      myBooking = await Booking.findById(req.params.id);
    } else {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Брондау идентификаторы көрсетілмеген немесе қате'
      ));
    }

    // check room available
    if (!myBooking) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Брондау табылмады'
      ));
    }

    // check booking already add reviews
    if (myBooking.reviews) {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Бұл брондауға пікір қалдырылған'
      ));
    }

    // check booking status is `in-reviews`
    if (myBooking.booking_status !== 'in-reviews') {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Брондаудың қазіргі күйінде пікір қалдыру мүмкін емес'
      ));
    }

    // check if user has already reviewed this room
    const existingReview = await Review.findOne({
      user_id: req.user.id,
      room_id: myBooking.room_id
    });

    if (existingReview) {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Сіз бұл нөмірге пікір қалдырдыңыз.'
      ));
    }

    // create a user new room review and save to database
    const savedReview = await Review.create({
      user_id: req.user.id,
      room_id: myBooking.room_id,
      booking_id: req.params.id,
      rating,
      message
    });

    // update the booking with the review ID
    myBooking.reviews = savedReview._id;
    myBooking.booking_status = 'completed';
    await myBooking.save({ validateBeforeSave: false });

    // success response with register new user
    res.status(201).json(successResponse(
      0,
      'СӘТТІ',
      'Нөмір туралы пікіріңіз жарияланды',
      savedReview
    ));
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};

// TODO: controller for get an room reviews list
exports.getRoomReviewsList = async (req, res) => {
  try {
    // finding by a review by id
    let myReviews = null;

    if ((req.params.room_id)) {
      myReviews = await Review.find({ room_id: req.params.room_id })
        .populate('user_id');
    } else {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Брондау идентификаторы көрсетілмеген немесе қате'
      ));
    }

    // check review available
    if (!myReviews) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Пікір табылмады'
      ));
    }

    // filtering reviews based on different types query
    const reviewQuery = new MyQueryHelper(Review.find({ room_id: req.params.room_id })
      .populate('user_id'), req.query)
      .sort()
      .paginate();
    const findReviews = await reviewQuery.query;

    const mapperReviews = findReviews?.map((data) => ({
      id: data?.id,
      rating: data?.rating,
      message: data?.message,
      room_id: data?.room_id,
      booking_id: data?.booking_id,
      reviews_by: {
        id: data?.user_id?._id,
        userName: data?.user_id?.userName,
        fullName: data?.user_id?.fullName,
        email: data?.user_id?.email,
        phone: data?.user_id?.phone,
        avatar: process.env.APP_BASE_URL + data?.user_id?.avatar,
        gender: data?.user_id?.gender,
        dob: data?.user_id?.dob,
        address: data?.user_id?.address,
        role: data?.user_id?.role,
        verified: data?.user_id?.verified,
        status: data?.user_id?.status,
        createdAt: data?.user_id?.createdAt,
        updatedAt: data?.user_id?.updatedAt
      },
      created_at: data?.createdAt,
      updated_at: data?.updatedAt
    }));

    // success response with the reviews list
    res.status(200).json(successResponse(
      0,
      'СӘТТІ',
      'Пікірлер тізімі жүктелді',
      {
        rows: mapperReviews,
        total_rows: myReviews.length,
        response_rows: findReviews.length,
        total_page: req?.query?.keyword ? Math.ceil(findReviews.length / req.query.limit) : Math.ceil(myReviews.length / req.query.limit),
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

// TODO: controller for edit self room review
exports.editSelfRoomReview = async (req, res) => {
  try {
    const { rating, message } = req.body;

    // check `rating` filed exits
    if (!rating) {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Баға қою қажет'
      ));
    }

    // check `message` filed exits
    if (!message) {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Пікір жазу қажет'
      ));
    }

    // finding by a review by id
    let myReviews = null;

    if ((req.params.review_id)) {
      myReviews = await Review.findById(req.params.review_id)
        .populate('user_id');
    } else {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Брондау идентификаторы көрсетілмеген немесе қате'
      ));
    }

    // check review available
    if (!myReviews) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Пікір табылмады'
      ));
    }

    if (myReviews?.user_id?.id !== req?.user?.id) {
      return res.status(406).json(errorResponse(
        6,
        'КІРУГЕ РҰҚСАТ ЖОҚ',
        'Тек өз пікіріңізді өңдей аласыз'
      ));
    }

    // update review info & save database
    const updatedReview = await Review.findByIdAndUpdate(
      req.params.review_id,
      { rating, message },
      { runValidators: true, new: true }
    );

    // success response with the update review
    res.status(200).json(successResponse(
      0,
      'СӘТТІ',
      'Нөмір туралы пікіріңіз жаңартылды',
      updatedReview
    ));
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};

// TODO: controller for delete self room review
exports.deleteSelfRoomReview = async (req, res) => {
  try {
    let myReview = null;

    if (req.params.review_id) {
      myReview = await Review.findById(req.params.review_id);
    } else {
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Пікір идентификаторы көрсетілмеген'
      ));
    }

    // check review available
    if (!myReview) {
      return res.status(404).json(errorResponse(
        4,
        'ТАБЫЛМАДЫ',
        'Пікір табылмады'
      ));
    }

    const reviewOwnerId = String(myReview.user_id?.id || myReview.user_id);
    if (reviewOwnerId !== String(req?.user?.id)) {
      return res.status(406).json(errorResponse(
        6,
        'КІРУГЕ РҰҚСАТ ЖОҚ',
        'Тек өз пікіріңізді жоя аласыз'
      ));
    }

    // find the booking associated with the review to revert status
    if (myReview.booking_id) {
      const myBooking = await Booking.findById(myReview.booking_id);
      if (myBooking) {
        myBooking.booking_status = 'in-reviews';
        await myBooking.save();
      }
    }

    // delete the review from database
    await Review.findByIdAndDelete(req.params.review_id);

    // success response with delete confirmation
    res.status(200).json(successResponse(
      0,
      'СӘТТІ',
      'Нөмір туралы пікіріңіз жойылды'
    ));
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};
