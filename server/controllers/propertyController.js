const mongoose = require("mongoose");
const Property = require("../models/Property");

const allowedFields = [
  "name",
  "address",
  "type",
  "bedrooms",
  "rent",
  "status",
  "tenant",
  "image",
];

const toClientProperty = (property) => ({
  id: property._id.toString(),
  name: property.name,
  address: property.address,
  type: property.type,
  bedrooms: property.bedrooms,
  rent: property.rent,
  status: property.status,
  tenant: property.tenant,
  image: property.image,
});

const getFields = (body) =>
  Object.fromEntries(
    allowedFields
      .filter((field) => body[field] !== undefined)
      .map((field) => [field, body[field]]),
  );

exports.list = async (req, res) => {
  try {
    const properties = await Property.find({ owner: req.user.userId }).sort({
      createdAt: -1,
    });
    res.json({ success: true, properties: properties.map(toClientProperty) });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Could not load properties" });
  }
};

exports.create = async (req, res) => {
  try {
    const property = await Property.create({
      ...getFields(req.body),
      owner: req.user.userId,
    });
    res
      .status(201)
      .json({ success: true, property: toClientProperty(property) });
  } catch (error) {
    const validationError =
      error.name === "ValidationError" || error.name === "CastError";
    res.status(validationError ? 400 : 500).json({
      success: false,
      message: validationError ? error.message : "Could not create property",
    });
  }
};

exports.update = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid property id" });
  }

  try {
    const property = await Property.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.userId },
      { $set: getFields(req.body) },
      { new: true, runValidators: true },
    );
    if (!property)
      return res
        .status(404)
        .json({ success: false, message: "Property not found" });
    return res.json({ success: true, property: toClientProperty(property) });
  } catch (error) {
    const validationError =
      error.name === "ValidationError" || error.name === "CastError";
    return res.status(validationError ? 400 : 500).json({
      success: false,
      message: validationError ? error.message : "Could not update property",
    });
  }
};

exports.remove = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid property id" });
  }

  try {
    const property = await Property.findOneAndDelete({
      _id: req.params.id,
      owner: req.user.userId,
    });
    if (!property)
      return res
        .status(404)
        .json({ success: false, message: "Property not found" });
    return res.json({ success: true, message: "Property removed" });
  } catch {
    return res
      .status(500)
      .json({ success: false, message: "Could not remove property" });
  }
};
