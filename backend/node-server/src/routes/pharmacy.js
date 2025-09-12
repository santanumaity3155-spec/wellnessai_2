const express = require('express');
const router = express.Router();
const pharmacyController = require('../controllers/pharmacyController');

// Get all pharmacies
router.get('/', pharmacyController.getAllPharmacies);

// Get nearby pharmacies
router.get('/nearby', pharmacyController.getNearbyPharmacies);

// Get a single pharmacy by ID
router.get('/:id', pharmacyController.getPharmacyById);

// Create a new pharmacy
router.post('/', pharmacyController.createPharmacy);

// Update a pharmacy by ID
router.put('/:id', pharmacyController.updatePharmacy);

// Delete a pharmacy by ID
router.delete('/:id', pharmacyController.deletePharmacy);

module.exports = router;
