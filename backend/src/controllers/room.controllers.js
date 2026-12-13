
const fs = require('fs');
const appRoot = require('app-root-path');
const Room = require('../models/room.model');
const logger = require('../middleware/winston.logger');
const { errorResponse, successResponse } = require('../configs/app.response');
const MyQueryHelper = require('../configs/api.feature');

// TODO: Controller for create new room
exports.createRoom = async (req, res) => {
  try {
    const {
      room_name, room_slug, room_type, room_price, room_size, room_capacity, allow_pets, provide_breakfast, featured_room, room_description, extra_facilities
    } = req.body;

    // check `room_name` filed exits
    if (!room_name) {
      for (const element of req.files) {
        fs.unlink(`${appRoot}/public/uploads/rooms/${element.filename}`, (err) => {
          if (err) { logger.error(err); }
        });
      }
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Нөмір атауын енгізіңіз'
      ));
    }

    // check `room_slug` filed exits
    if (!room_slug) {
      for (const element of req.files) {
        fs.unlink(`${appRoot}/public/uploads/rooms/${element.filename}`, (err) => {
          if (err) { logger.error(err); }
        });
      }
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Нөмірдің URL атауын енгізіңіз'
      ));
    }

    // check `room_type` filed exits
    if (!room_type) {
      for (const element of req.files) {
        fs.unlink(`${appRoot}/public/uploads/rooms/${element.filename}`, (err) => {
          if (err) { logger.error(err); }
        });
      }
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Нөмір түрін таңдаңыз'
      ));
    }

    // check `room_price` filed exits
    if (!room_price) {
      for (const element of req.files) {
        fs.unlink(`${appRoot}/public/uploads/rooms/${element.filename}`, (err) => {
          if (err) { logger.error(err); }
        });
      }
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Нөмір бағасын енгізіңіз'
      ));
    }

    // check `room_size` filed exits
    if (!room_size) {
      for (const element of req.files) {
        fs.unlink(`${appRoot}/public/uploads/rooms/${element.filename}`, (err) => {
          if (err) { logger.error(err); }
        });
      }
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Нөмір ауданын енгізіңіз'
      ));
    }

    // check `room_capacity` filed exits
    if (!room_capacity) {
      for (const element of req.files) {
        fs.unlink(`${appRoot}/public/uploads/rooms/${element.filename}`, (err) => {
          if (err) { logger.error(err); }
        });
      }
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Нөмір сыйымдылығын енгізіңіз'
      ));
    }

    // check `room_description` filed exits
    if (!room_description) {
      for (const element of req.files) {
        fs.unlink(`${appRoot}/public/uploads/rooms/${element.filename}`, (err) => {
          if (err) { logger.error(err); }
        });
      }
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Нөмір сипаттамасын енгізіңіз'
      ));
    }

    // ensure extra_facilities is an array
    const facilitiesArray = Array.isArray(extra_facilities) ?
      extra_facilities :
      (extra_facilities ? [extra_facilities] : []);

    // check `extra_facilities` filed exists and has at least one item
    if (facilitiesArray.length === 0) {
      for (const element of req.files) {
        fs.unlink(`${appRoot}/public/uploads/rooms/${element.filename}`, (err) => {
          if (err) { logger.error(err); }
        });
      }
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Кемінде бір қосымша мүмкіндікті таңдаңыз'
      ));
    }

    // check `req.files[0]` filed exits
    if (!req.files[0]) {
      for (const element of req.files) {
        fs.unlink(`${appRoot}/public/uploads/rooms/${element.filename}`, (err) => {
          if (err) { logger.error(err); }
        });
      }
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Нөмірдің кемінде бір суретін жүктеңіз'
      ));
    }

    // check `room_name` already exist in database
    const roomName = await Room.findOne({ room_name });
    if (roomName) {
      for (const element of req.files) {
        fs.unlink(`${appRoot}/public/uploads/rooms/${element.filename}`, (err) => {
          if (err) { logger.error(err); }
        });
      }
      return res.status(409).json(errorResponse(
        9,
        'БҰРЫННАН БАР',
        'Бұл атаумен нөмір бұрын қосылған'
      ));
    }

    // check `room_slug` already exist in database
    const roomSlug = await Room.findOne({ room_slug });
    if (roomSlug) {
      for (const element of req.files) {
        fs.unlink(`${appRoot}/public/uploads/rooms/${element.filename}`, (err) => {
          if (err) { logger.error(err); }
        });
      }
      return res.status(409).json(errorResponse(
        9,
        'БҰРЫННАН БАР',
        'Бұл URL атауы бұрын қолданылған'
      ));
    }

    // prepared user input room data to store database
    const data = {
      room_name,
      room_slug,
      room_type,
      room_price,
      room_size,
      room_capacity,
      allow_pets: String(allow_pets) === 'true',
      provide_breakfast: String(provide_breakfast) === 'true',
      featured_room: String(featured_room) === 'true',
      room_description,
      extra_facilities: facilitiesArray,
      room_images: req?.files?.map((file) => ({ url: `/uploads/rooms/${file.filename}` })),
      created_by: req.user.id
    };

    // save room data in database
    const room = await Room.create(data);

    // success response with register new user
    res.status(201).json(successResponse(
      0,
      'СӘТТІ',
      'Жаңа нөмір қосылды',
      room
    ));
  } catch (error) {
    for (const element of req.files) {
      fs.unlink(`${appRoot}/public/uploads/rooms/${element.filename}`, (err) => {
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

// TODO: Controller for get all rooms list
exports.getRoomsList = async (req, res) => {
  try {
    // finding all room data from database
    const rooms = await Room.find();

    // filtering rooms based on different types query
    const roomQuery = new MyQueryHelper(Room.find(), req.query).search('room_name').sort().paginate();
    const findRooms = await roomQuery.query;

    const mappedRooms = findRooms?.map((data) => ({
      id: data._id,
      room_name: data.room_name,
      room_slug: data.room_slug,
      room_type: data.room_type,
      room_price: data.room_price,
      room_size: data.room_size,
      room_capacity: data.room_capacity,
      allow_pets: data.allow_pets,
      provide_breakfast: data.provide_breakfast,
      featured_room: data.featured_room,
      room_description: data.room_description,
      room_status: data.room_status,
      extra_facilities: data.extra_facilities,
      room_images: data?.room_images?.map(
        (img) => ({ url: process.env.APP_BASE_URL + img.url })
      ),
      created_by: data.created_by,
      created_at: data.createdAt,
      updated_at: data.updatedAt
    }));

    res.status(200).json(successResponse(
      0,
      'СӘТТІ',
      'Нөмірлер тізімі жүктелді',
      {
        rows: mappedRooms,
        total_rows: rooms.length,
        response_rows: findRooms.length,
        total_page: req?.query?.keyword ? Math.ceil(findRooms.length / req.query.limit) : Math.ceil(rooms.length / req.query.limit),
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

// TODO: Controller for find a room by id or room slug_name
exports.getRoomByIdOrSlugName = async (req, res) => {
  try {
    let room = null;

    // First try to find by ID (numeric)
    if (!isNaN(req.params.id)) {
      room = await Room.findById(req.params.id).populate('created_by');
    }

    // If not found by ID or ID is not numeric, try finding by slug
    if (!room) {
      room = await Room.findOne({ room_slug: req.params.id }).populate('created_by');
    }

    if (!room) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Нөмір табылмады'
      ));
    }

    const organizedRoom = {
      id: room?._id,
      room_name: room?.room_name,
      room_slug: room?.room_slug,
      room_type: room?.room_type,
      room_price: room?.room_price,
      room_size: room?.room_size,
      room_capacity: room?.room_capacity,
      allow_pets: room?.allow_pets,
      provide_breakfast: room?.provide_breakfast,
      featured_room: room?.featured_room,
      room_description: room?.room_description,
      room_status: room?.room_status,
      extra_facilities: room?.extra_facilities,
      room_images: room?.room_images?.map(
        (img) => ({ url: process.env.APP_BASE_URL + img.url })
      ),
      created_by: {
        id: room?.created_by._id,
        userName: room?.created_by.userName,
        fullName: room?.created_by.fullName,
        email: room?.created_by.email,
        phone: room?.created_by.phone,
        avatar: process.env.APP_BASE_URL + room?.created_by.avatar,
        gender: room?.created_by.gender,
        dob: room?.created_by.dob,
        address: room?.created_by.address,
        role: room?.created_by.role,
        verified: room?.created_by.verified,
        status: room?.created_by.status,
        createdAt: room?.created_by.createdAt,
        updatedAt: room?.created_by.updatedAt
      },
      created_at: room?.createdAt,
      updated_at: room?.updatedAt
    };

    res.status(200).json(successResponse(
      0,
      'СӘТТІ',
      'Пайдаланушы мәліметтері жүктелді',
      organizedRoom
    ));
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};

// TODO: Controller for edit room
exports.editRoomByAdmin = async (req, res) => {
  try {
    const {
      room_name, room_slug, room_type, room_price, room_size, room_capacity, allow_pets, provide_breakfast, featured_room, room_description, extra_facilities
    } = req.body;

    // check `room_name` filed exits
    if (!room_name) {
      for (const element of req.files) {
        fs.unlink(`${appRoot}/public/uploads/rooms/${element.filename}`, (err) => {
          if (err) { logger.error(err); }
        });
      }
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Нөмір атауын енгізіңіз'
      ));
    }

    // check `room_slug` filed exits
    if (!room_slug) {
      for (const element of req.files) {
        fs.unlink(`${appRoot}/public/uploads/rooms/${element.filename}`, (err) => {
          if (err) { logger.error(err); }
        });
      }
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Нөмірдің URL атауын енгізіңіз'
      ));
    }

    // check `room_type` filed exits
    if (!room_type) {
      for (const element of req.files) {
        fs.unlink(`${appRoot}/public/uploads/rooms/${element.filename}`, (err) => {
          if (err) { logger.error(err); }
        });
      }
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Нөмір түрін таңдаңыз'
      ));
    }

    // check `room_price` filed exits
    if (!room_price) {
      for (const element of req.files) {
        fs.unlink(`${appRoot}/public/uploads/rooms/${element.filename}`, (err) => {
          if (err) { logger.error(err); }
        });
      }
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Нөмір бағасын енгізіңіз'
      ));
    }

    // check `room_size` filed exits
    if (!room_size) {
      for (const element of req.files) {
        fs.unlink(`${appRoot}/public/uploads/rooms/${element.filename}`, (err) => {
          if (err) { logger.error(err); }
        });
      }
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Нөмір ауданын енгізіңіз'
      ));
    }

    // check `room_capacity` filed exits
    if (!room_capacity) {
      for (const element of req.files) {
        fs.unlink(`${appRoot}/public/uploads/rooms/${element.filename}`, (err) => {
          if (err) { logger.error(err); }
        });
      }
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Нөмір сыйымдылығын енгізіңіз'
      ));
    }

    // check `room_description` filed exits
    if (!room_description) {
      for (const element of req.files) {
        fs.unlink(`${appRoot}/public/uploads/rooms/${element.filename}`, (err) => {
          if (err) { logger.error(err); }
        });
      }
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Нөмір сипаттамасын енгізіңіз'
      ));
    }

    // ensure extra_facilities is an array
    const facilitiesArray = Array.isArray(extra_facilities) ?
      extra_facilities :
      (extra_facilities ? [extra_facilities] : []);

    // check `extra_facilities` filed exits
    if (facilitiesArray.length === 0) {
      for (const element of req.files) {
        fs.unlink(`${appRoot}/public/uploads/rooms/${element.filename}`, (err) => {
          if (err) { logger.error(err); }
        });
      }
      return res.status(400).json(errorResponse(
        1,
        'СӘТСІЗ',
        'Кемінде бір қосымша мүмкіндікті таңдаңыз'
      ));
    }

    // Images are now optional in Edit mode

    // finding by room by room id
    let room = null;

    if (req.params.id) {
      room = await Room.findById(req.params.id);
    }

    if (!room) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Нөмір табылмады'
      ));
    }

    // prepared update data
    const updateData = {
      room_name,
      room_slug,
      room_type,
      room_price,
      room_size,
      room_capacity,
      allow_pets: String(allow_pets) === 'true',
      provide_breakfast: String(provide_breakfast) === 'true',
      featured_room: String(featured_room) === 'true',
      room_description,
      extra_facilities: facilitiesArray,
      updatedAt: Date.now()
    };

    // if new images are uploaded, delete old ones and add new ones
    if (req.files && req.files.length > 0) {
      // delete room old images
      for (const element of room.room_images) {
        fs.unlink(`${appRoot}/public/${element.url}`, (err) => {
          if (err) { logger.error(err); }
        });
      }
      updateData.room_images = req.files.map(
        (file) => ({ url: `/uploads/rooms/${file.filename}` })
      );
    }

    // update room info & save database
    const updatedRoom = await Room.findByIdAndUpdate(
      req.params.id,
      updateData,
      { runValidators: true, new: true }
    );

    // success response with register new user
    res.status(201).json(successResponse(
      0,
      'СӘТТІ',
      'Нөмір мәліметтері жаңартылды',
      updatedRoom
    ));
  } catch (error) {
    for (const element of req.files) {
      fs.unlink(`${appRoot}/public/uploads/rooms/${element.filename}`, (err) => {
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

// TODO: Controller for delete room using ID by admin
exports.deleteRoomById = async (req, res) => {
  try {
    // check if room exists
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json(errorResponse(
        4,
        'БЕЛГІСІЗ СҰРАНЫС',
        'Нөмір табылмады'
      ));
    }

    // delete room form database
    await Room.findByIdAndDelete(room.id);

    // delete old images
    (() => {
      for (const element of room.room_images) {
        fs.unlink(`${appRoot}/public/${element.url}`, (err) => {
          if (err) { logger.error(err); }
        });
      }
    })();

    res.status(200).json(successResponse(
      0,
      'СӘТТІ',
      'Нөмір дерекқордан жойылды'
    ));
  } catch (error) {
    res.status(500).json(errorResponse(
      2,
      'СЕРВЕР ҚАТЕСІ',
      error
    ));
  }
};

// TODO: Controller for get featured rooms list
exports.getFeaturedRoomsList = async (req, res) => {
  try {
    // finding featured room data from database
    const rooms = await Room.find({ featured_room: true });

    // filtering rooms based on different types query
    const roomQuery = new MyQueryHelper(Room.find(
      { featured_room: true }
    ), req.query).search('room_name').sort().paginate();
    const findRooms = await roomQuery.query;

    const mappedRooms = findRooms?.map((data) => ({
      id: data._id,
      room_name: data.room_name,
      room_slug: data.room_slug,
      room_type: data.room_type,
      room_price: data.room_price,
      room_size: data.room_size,
      room_capacity: data.room_capacity,
      allow_pets: data.allow_pets,
      provide_breakfast: data.provide_breakfast,
      featured_room: data.featured_room,
      room_description: data.room_description,
      room_status: data.room_status,
      extra_facilities: data.extra_facilities,
      room_images: data?.room_images?.map(
        (img) => ({ url: process.env.APP_BASE_URL + img.url })
      ),
      created_by: data.created_by,
      created_at: data.createdAt,
      updated_at: data.updatedAt
    }));

    res.status(200).json(successResponse(
      0,
      'СӘТТІ',
      'Таңдаулы нөмірлер тізімі жүктелді',
      {
        rows: mappedRooms,
        total_rows: rooms.length,
        response_rows: findRooms.length,
        total_page: req?.query?.keyword ? Math.ceil(findRooms.length / req.query.limit) : Math.ceil(rooms.length / req.query.limit),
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
