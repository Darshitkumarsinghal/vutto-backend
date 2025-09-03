import mongoose from 'mongoose';

const bikeSchema = new mongoose.Schema({
  brand: { type: String, required: true, trim: true },
  model: { type: String, required: true, trim: true },
  year: { type: Number, required: true, min: 1980, max: new Date().getFullYear() },
  price: { type: Number, required: true, min: 0 },
  kilometers_driven: { type: Number, required: true, min: 0 },
  location: { type: String, required: true, trim: true },
  imageUrl: { type: String, trim: true },
  sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

// expose virtual 'id' field
bikeSchema.virtual('id').get(function(){ return this._id.toHexString(); });
bikeSchema.set('toJSON', { virtuals: true });

export default mongoose.model('Bike', bikeSchema);