const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
          default: 1,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Calculate total
cartSchema.methods.calculateTotal = async function () {
  const Cart = this.constructor;
  await this.populate('items.product');
  
  let total = 0;
  this.items.forEach((item) => {
    if (item.product && item.product.price) {
      total += item.product.price * item.quantity;
    }
  });
  
  return total;
};

module.exports = mongoose.model('Cart', cartSchema);


