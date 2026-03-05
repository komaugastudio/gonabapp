const Ride = require('../models/Ride');
const User = require('../models/User');

// @desc Request Ride
exports.requestRide = async (req, res) => {
  try {
    const {
      pickupLocation,
      dropoffLocation,
      vehicleType,
      passengerCount,
      notes
    } = req.body;

    // Validation
    if (!pickupLocation || !dropoffLocation || !vehicleType) {
      return res.status(400).json({
        success: false,
        message: 'Lokasi pickup, dropoff, dan tipe kendaraan harus diisi'
      });
    }

    // Calculate estimated distance and fare
    // In production, use Google Maps API
    const estimatedDistance = 5; // km (dummy)
    const estimatedDuration = 15; // minutes (dummy)

    const baseFare = 5000;
    const perKmRate = 2500;
    const perMinuteRate = 500;

    const estimatedPrice = baseFare + 
      (estimatedDistance * perKmRate) + 
      (estimatedDuration * perMinuteRate);

    // Create ride
    const ride = await Ride.create({
      customerId: req.user.id,
      pickupLocation: {
        address: pickupLocation.address,
        coordinates: {
          type: 'Point',
          coordinates: [pickupLocation.longitude, pickupLocation.latitude]
        }
      },
      dropoffLocation: {
        address: dropoffLocation.address,
        coordinates: {
          type: 'Point',
          coordinates: [dropoffLocation.longitude, dropoffLocation.latitude]
        }
      },
      vehicleType,
      estimatedDistance,
      estimatedDuration,
      estimatedPrice,
      baseFare,
      perKmRate,
      perMinuteRate,
      passengerCount: passengerCount || 1,
      notes,
      status: 'requested'
    });

    res.status(201).json({
      success: true,
      message: 'Pesanan ride berhasil dibuat',
      data: ride
    });

  } catch (error) {
    console.error('Request ride error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat membuat pesanan',
      error: error.message
    });
  }
};

// @desc Get Available Drivers
exports.getAvailableDrivers = async (req, res) => {
  try {
    const { latitude, longitude, vehicleType } = req.query;

    // Find drivers near pickup location
    // Using geospatial query
    const drivers = await User.find({
      role: 'driver',
      isActive: true,
      isBlocked: false,
      'driverInfo.vehicleType': vehicleType,
      'location.coordinates': {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(longitude), parseFloat(latitude)]
          },
          $maxDistance: 5000 // 5km radius
        }
      }
    }).select('name phone profileImage averageRating totalRatings driverInfo location');

    res.status(200).json({
      success: true,
      data: {
        count: drivers.length,
        drivers
      }
    });

  } catch (error) {
    console.error('Get available drivers error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mencari driver',
      error: error.message
    });
  }
};

// @desc Accept Ride (Driver)
exports.acceptRide = async (req, res) => {
  try {
    const { rideId } = req.params;

    const ride = await Ride.findById(rideId);

    if (!ride) {
      return res.status(404).json({
        success: false,
        message: 'Ride tidak ditemukan'
      });
    }

    if (ride.status !== 'requested') {
      return res.status(400).json({
        success: false,
        message: 'Ride tidak dapat diterima'
      });
    }

    // Update ride
    ride.driverId = req.user.id;
    ride.status = 'accepted';
    await ride.save();

    // Populate driver info
    await ride.populate('driverId', 'name phone profileImage');

    res.status(200).json({
      success: true,
      message: 'Ride berhasil diterima',
      data: ride
    });

  } catch (error) {
    console.error('Accept ride error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat menerima ride',
      error: error.message
    });
  }
};

// @desc Get Ride Details
exports.getRideDetails = async (req, res) => {
  try {
    const { rideId } = req.params;

    const ride = await Ride.findById(rideId)
      .populate('customerId', 'name phone profileImage')
      .populate('driverId', 'name phone profileImage averageRating');

    if (!ride) {
      return res.status(404).json({
        success: false,
        message: 'Ride tidak ditemukan'
      });
    }

    res.status(200).json({
      success: true,
      data: ride
    });

  } catch (error) {
    console.error('Get ride details error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mendapatkan data ride',
      error: error.message
    });
  }
};

// @desc Complete Ride
exports.completeRide = async (req, res) => {
  try {
    const { rideId } = req.params;
    const { actualDistance, actualDuration, actualPrice } = req.body;

    const ride = await Ride.findById(rideId);

    if (!ride) {
      return res.status(404).json({
        success: false,
        message: 'Ride tidak ditemukan'
      });
    }

    // Update ride
    ride.actualDistance = actualDistance;
    ride.actualDuration = actualDuration;
    ride.actualPrice = actualPrice;
    ride.finalPrice = actualPrice - (ride.discount || 0);
    ride.status = 'completed';
    ride.dropoffTime = new Date();
    await ride.save();

    res.status(200).json({
      success: true,
      message: 'Ride berhasil diselesaikan',
      data: ride
    });

  } catch (error) {
    console.error('Complete ride error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat menyelesaikan ride',
      error: error.message
    });
  }
};

// @desc Get User Rides
exports.getUserRides = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;

    let query = { customerId: req.user.id };
    if (status) {
      query.status = status;
    }

    const rides = await Ride.find(query)
      .populate('driverId', 'name phone profileImage averageRating')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Ride.countDocuments(query);

    res.status(200).json({
      success: true,
      data: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
        rides
      }
    });

  } catch (error) {
    console.error('Get user rides error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mendapatkan data ride',
      error: error.message
    });
  }
};

// @desc Cancel Ride
exports.cancelRide = async (req, res) => {
  try {
    const { rideId } = req.params;
    const { reason } = req.body;

    const ride = await Ride.findById(rideId);

    if (!ride) {
      return res.status(404).json({
        success: false,
        message: 'Ride tidak ditemukan'
      });
    }

    if (ride.status === 'completed' || ride.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Ride tidak dapat dibatalkan'
      });
    }

    ride.status = 'cancelled';
    ride.cancelledBy = 'customer';
    ride.cancellationReason = reason;
    await ride.save();

    res.status(200).json({
      success: true,
      message: 'Ride berhasil dibatalkan',
      data: ride
    });

  } catch (error) {
    console.error('Cancel ride error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat membatalkan ride',
      error: error.message
    });
  }
};
