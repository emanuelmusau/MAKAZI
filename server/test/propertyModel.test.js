const test = require("node:test");
const assert = require("node:assert/strict");
const mongoose = require("mongoose");
const Property = require("../models/Property");

test("property requires an owner, name, address, bedrooms, and rent", async () => {
  const property = new Property({});
  const error = await property
    .validate()
    .catch((validationError) => validationError);

  assert.ok(error.errors.owner);
  assert.ok(error.errors.name);
  assert.ok(error.errors.address);
  assert.ok(error.errors.bedrooms);
  assert.ok(error.errors.rent);
});

test("property accepts valid Makazi portfolio data", async () => {
  const property = new Property({
    owner: new mongoose.Types.ObjectId(),
    name: "Garden Court",
    address: "Kilimani, Nairobi",
    type: "Apartment",
    bedrooms: 2,
    rent: 68000,
    status: "Occupied",
    tenant: "Amina Wanjiku",
  });

  await assert.doesNotReject(() => property.validate());
});

test("property rejects unsupported status and negative rent", async () => {
  const property = new Property({
    owner: new mongoose.Types.ObjectId(),
    name: "Invalid property",
    address: "Nairobi",
    type: "Apartment",
    bedrooms: 1,
    rent: -1,
    status: "Pending",
  });
  const error = await property
    .validate()
    .catch((validationError) => validationError);

  assert.ok(error.errors.rent);
  assert.ok(error.errors.status);
});
