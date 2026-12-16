const Order = require("../models/order");
const Rating = require("../models/rating");
const CustomOrder = require("../models/customOrder");
const Product = require("../models/product");

// PLACE ORDER
exports.placeOrder = async (req, res) => {
  const { userId, product, size, price, quantity, note, cartItems } = req.body;

  if (!userId || !product || !size || !price) {
    return res.json({ status: "error", message: "Missing fields" });
  }

  try {
    // CART ORDER STOCK REDUCE
    if (cartItems && Array.isArray(cartItems) && cartItems.length > 0) {
      for (let item of cartItems) {
        const dbProduct = await Product.findOne({
          name: { $regex: item.name, $options: "i" }
        });

        if (!dbProduct) {
          return res.json({
            status: "error",
            message: `${item.name} not found`
          });
        }

        if (dbProduct.stock < item.quantity) {
          return res.json({
            status: "error",
            message: `${item.name} has only ${dbProduct.stock} left`
          });
        }
      }

      for (let item of cartItems) {
        await Product.findOneAndUpdate(
          { name: { $regex: item.name, $options: "i" } },
          { $inc: { stock: -Number(item.quantity || 1) } }
        );
      }
    }

    // SINGLE PRODUCT STOCK REDUCE
    if (!cartItems) {
      const productName = product.replace(" Statue", "");

      const dbProduct = await Product.findOne({
        name: { $regex: productName, $options: "i" }
      });

      if (!dbProduct) {
        return res.json({
          status: "error",
          message: "Product not found"
        });
      }

      if (dbProduct.stock < Number(quantity || 1)) {
        return res.json({
          status: "error",
          message: `Only ${dbProduct.stock} stock left`
        });
      }

      await Product.findByIdAndUpdate(dbProduct._id, {
        $inc: { stock: -Number(quantity || 1) }
      });
    }

    const order = new Order({
      userId,
      product,
      size,
      price,
      quantity,
      note,
      cartItems
    });

    await order.save();

    res.json({ status: "success" });

  } catch (err) {
    console.log(err);
    res.json({ status: "error", message: "Order failed" });
  }
};


// GET ORDERS
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId });
    res.json({ status: "success", orders });
  } catch (err) {
    res.json({ status: "error" });
  }
};


// SUBMIT REVIEW
exports.submitReview = async (req, res) => {
  const { orderId, userId, rating, review } = req.body;

  try {
    const order = await Order.findById(orderId);

    if (!order) return res.json({ status: "error" });

    if (String(order.userId) !== String(userId)) {
      return res.json({ status: "error" });
    }

    if (order.userRating && order.userRating > 0) {
      return res.json({
        status: "error",
        message: "Already reviewed this order"
      });
    }

    const User = require("../models/users");
    const user = await User.findById(userId);

    await Rating.create({
      product: order.product,
      userId,
      userName: user ? user.name : "Customer",
      rating,
      review
    });

    order.userRating = rating;
    order.review = review;
    order.reviewedBy = userId;

    await order.save();

    res.json({ status: "success" });

  } catch (err) {
    res.json({ status: "error" });
  }
};


// GET REVIEWS
exports.getReviews = async (req, res) => {
  try {
    const reviews = await Rating.find({
      product: { $regex: req.params.product, $options: "i" }
    });

    const total = reviews.length;

    const avg =
      total === 0
        ? 0
        : (
            reviews.reduce((sum, r) => sum + r.rating, 0) / total
          ).toFixed(1);

    res.json({
      status: "success",
      reviews: reviews.map((r) => ({
        userRating: r.rating,
        review: r.review,
        userName: r.userName || "Customer",
        createdAt: r.createdAt
      })),
      avgRating: avg,
      totalRatings: total
    });

  } catch (err) {
    res.json({ status: "error" });
  }
};


// PRODUCT STATS
exports.getProductStats = async (req, res) => {
  try {
    const orders = await Order.countDocuments({
      product: { $regex: req.params.product, $options: "i" }
    });

    res.json({ status: "success", orders });

  } catch (err) {
    res.json({ status: "error", orders: 0 });
  }
};


// UPDATE CUSTOM ORDER STATUS - ADMIN
exports.updateCustomOrderStatus = async (req, res) => {
  const { orderId, status } = req.body;

  if (!orderId || !status) {
    return res.json({ status: "error", message: "Missing fields" });
  }

  try {
    await CustomOrder.findByIdAndUpdate(orderId, { status });

    res.json({ status: "success" });
  } catch (err) {
    res.json({ status: "error" });
  }
};