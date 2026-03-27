const mongoose = require('mongoose');

const medicationSchema = new mongoose.Schema({
  // Human-readable medication name (e.g., "Paracetamol")
  name: {
    type: String,
    required: true,
    trim: true,
    validate: {
      validator: v => typeof v === 'string' && v.trim().length > 0,
      message: 'Medication name is required'
    }
  },
  dosage: {
    type: String,
    required: true,
    trim: true,
    validate: {
      validator: v => typeof v === 'string' && v.trim().length > 0,
      message: 'Dosage is required'
    }
  },
  frequency: {
    type: String,
    required: true,
    trim: true,
    validate: {
      validator: v => typeof v === 'string' && v.trim().length > 0,
      message: 'Frequency is required'
    }
  },
  duration: {
    type: String,
    required: true,
    trim: true,
    validate: {
      validator: v => typeof v === 'string' && v.trim().length > 0,
      message: 'Duration is required'
    }
  },
  // Optional free-text instructions (e.g., "After food")
  instructions: { type: String, default: '' }
}, { _id: false });

const prescriptionSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  // New scalable structure: one prescription can contain many medicines.
  medications: {
    type: [medicationSchema],
    required: true,
    validate: {
      validator: v => Array.isArray(v) && v.length > 0,
      message: 'At least one medication is required'
    }
  },

  // Diagnosis for the prescription (free-text).
  diagnosis: { type: String, default: '' },

  // Legacy fields kept optional for backward compatibility with old records.
  // New writes should use `medications` instead.
  medication: { type: String, default: '' },
  dosage: { type: String, default: '' },
  duration: { type: String, default: '' },
  instructions: { type: String, default: '' },
  frequency: { type: String, default: 'Once daily' },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  deactivatedAt: { type: Date, default: null },
  createdAt: { type: Date, default: Date.now }
});

// Helps queries for active prescriptions (not enforced uniquely here).
// Consistency is enforced in application logic in `createPrescription`.
prescriptionSchema.index({ patientId: 1, status: 1 });

module.exports = mongoose.model('Prescription', prescriptionSchema);
