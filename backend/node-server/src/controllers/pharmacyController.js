const Pharmacy = require('../models/Pharmacy');
const logger = require('../utils/logger');

// GET /api/pharmacies
exports.getAllPharmacies = async (req, res) => {
    try {
        const pharmacies = await Pharmacy.find();
        res.json({ success: true, data: pharmacies });
    } catch (error) {
        logger.error('Error fetching pharmacies:', error);
        res.status(500).json({ success: false, message: 'Error fetching pharmacies' });
    }
};

// GET /api/pharmacies/:id
exports.getPharmacyById = async (req, res) => {
    try {
        const pharmacy = await Pharmacy.findById(req.params.id);
        if (!pharmacy) {
            return res.status(404).json({ success: false, message: 'Pharmacy not found' });
        }
        res.json({ success: true, data: pharmacy });
    } catch (error) {
        logger.error('Error fetching pharmacy:', error);
        res.status(500).json({ success: false, message: 'Error fetching pharmacy' });
    }
};

// GET /api/pharmacies/nearby
exports.getNearbyPharmacies = async (req, res) => {
    try {
        const { latitude, longitude, radius = 10000 } = req.query; // default 10km

        if (!latitude || !longitude || isNaN(parseFloat(latitude)) || isNaN(parseFloat(longitude))) {
            logger.warn('Bad request for nearby pharmacies with invalid coordinates:', req.query);
            return res.status(400).json({
                success: false,
                message: 'Invalid or missing latitude/longitude query parameters.'
            });
        }
        
        const pharmacies = await Pharmacy.find({
            location: {
                $near: {
                    $geometry: {
                        type: "Point",
                        coordinates: [parseFloat(longitude), parseFloat(latitude)]
                    },
                    $maxDistance: parseInt(radius)
                }
            }
        }).limit(10);

        res.json({ success: true, data: pharmacies });
    } catch (error) {
        logger.error('Error fetching nearby pharmacies:', error);
        res.status(500).json({ success: false, message: 'Error fetching nearby pharmacies' });
    }
};

// POST /api/pharmacies
exports.createPharmacy = async (req, res) => {
    try {
        const pharmacy = new Pharmacy(req.body);
        await pharmacy.save();
        res.status(201).json({ success: true, data: pharmacy });
    } catch (error) {
        logger.error('Error creating pharmacy:', error);
        res.status(500).json({ success: false, message: 'Error creating pharmacy' });
    }
};

// PUT /api/pharmacies/:id
exports.updatePharmacy = async (req, res) => {
    try {
        const pharmacy = await Pharmacy.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!pharmacy) {
            return res.status(404).json({ success: false, message: 'Pharmacy not found' });
        }
        res.json({ success: true, data: pharmacy });
    } catch (error) {
        logger.error('Error updating pharmacy:', error);
        res.status(500).json({ success: false, message: 'Error updating pharmacy' });
    }
};

// DELETE /api/pharmacies/:id
exports.deletePharmacy = async (req, res) => {
    try {
        const pharmacy = await Pharmacy.findByIdAndDelete(req.params.id);
        if (!pharmacy) {
            return res.status(404).json({ success: false, message: 'Pharmacy not found' });
        }
        res.json({ success: true, data: {} });
    } catch (error) {
        logger.error('Error deleting pharmacy:', error);
        res.status(500).json({ success: false, message: 'Error deleting pharmacy' });
    }
};
