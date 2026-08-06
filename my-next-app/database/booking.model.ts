import mongoose, { Schema, type Document, type Model, type Types } from "mongoose";

import { Event } from "./event.model";

export interface IBooking extends Document {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

const bookingSchema = new Schema<IBooking>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: [true, "Event reference is required"],
      index: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please provide a valid email"],
    },
  },
  {
    timestamps: true,
    strict: true,
  }
);

// Ensure the referenced event exists before saving the booking.
bookingSchema.pre("save", async function (next) {
  const doc = this as mongoose.Document & IBooking;

  try {
    const existingEvent = await Event.findById(doc.eventId).lean().exec();

    if (!existingEvent) {
      return next(new Error("Referenced event does not exist"));
    }
  } catch (error) {
    return next(error as Error);
  }

  return next();
});

export const Booking: Model<IBooking> =
  (mongoose.models.Booking as Model<IBooking>) || mongoose.model<IBooking>("Booking", bookingSchema);
