import mongoose, { Schema, type Document, type Model, type Types } from "mongoose";

export interface IEvent extends Document {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const eventSchema = new Schema<IEvent>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [1, "Title cannot be empty"],
    },
    slug: {
      type: String,
      unique: true,
      trim: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      minlength: [1, "Description cannot be empty"],
    },
    overview: {
      type: String,
      required: [true, "Overview is required"],
      trim: true,
      minlength: [1, "Overview cannot be empty"],
    },
    image: {
      type: String,
      required: [true, "Image is required"],
      trim: true,
      minlength: [1, "Image cannot be empty"],
    },
    venue: {
      type: String,
      required: [true, "Venue is required"],
      trim: true,
      minlength: [1, "Venue cannot be empty"],
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
      minlength: [1, "Location cannot be empty"],
    },
    date: {
      type: String,
      required: [true, "Date is required"],
      trim: true,
    },
    time: {
      type: String,
      required: [true, "Time is required"],
      trim: true,
    },
    mode: {
      type: String,
      required: [true, "Mode is required"],
      trim: true,
      minlength: [1, "Mode cannot be empty"],
    },
    audience: {
      type: String,
      required: [true, "Audience is required"],
      trim: true,
      minlength: [1, "Audience cannot be empty"],
    },
    agenda: {
      type: [String],
      required: [true, "Agenda is required"],
      validate: {
        validator: (value: string[]): boolean => value.length > 0,
        message: "Agenda must contain at least one item",
      },
    },
    organizer: {
      type: String,
      required: [true, "Organizer is required"],
      trim: true,
      minlength: [1, "Organizer cannot be empty"],
    },
    tags: {
      type: [String],
      required: [true, "Tags are required"],
      validate: {
        validator: (value: string[]): boolean => value.length > 0,
        message: "Tags must contain at least one item",
      },
    },
  },
  {
    timestamps: true,
    strict: true,
  }
);

function toSlug(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function normalizeDate(value: string): string {
  const trimmed = value.trim();
  const parsed = new Date(trimmed);

  if (Number.isNaN(parsed.getTime())) {
    throw new Error("Invalid event date");
  }

  return parsed.toISOString().split("T")[0] ?? trimmed;
}

function normalizeTime(value: string): string {
  const trimmed = value.trim();
  const match = trimmed.match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i);

  if (!match) {
    throw new Error("Invalid event time");
  }

  const hours = Number(match[1]);
  const minutes = match[2] ? Number(match[2]) : 0;
  const suffix = match[3]?.toLowerCase();

  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    throw new Error("Invalid event time");
  }

  let normalizedHours = hours;

  if (suffix === "pm" && hours < 12) {
    normalizedHours += 12;
  }

  if (suffix === "am" && hours === 12) {
    normalizedHours = 0;
  }

  return `${String(normalizedHours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

// Generate a URL-friendly slug from the title and only update it when the title changes.
eventSchema.pre("save", function (next) {
  const doc = this as mongoose.Document & IEvent;

  if (doc.isModified("title")) {
    doc.slug = toSlug(doc.title);
  }

  if (!doc.slug) {
    doc.slug = toSlug(doc.title);
  }

  if (!doc.isModified("date") && !doc.isModified("title")) {
    return next();
  }

  try {
    doc.date = normalizeDate(doc.date);
  } catch (error) {
    return next(error as Error);
  }

  try {
    doc.time = normalizeTime(doc.time);
  } catch (error) {
    return next(error as Error);
  }

  const requiredFields: Array<keyof Pick<IEvent, "title" | "description" | "overview" | "image" | "venue" | "location" | "date" | "time" | "mode" | "audience" | "organizer">> = [
    "title",
    "description",
    "overview",
    "image",
    "venue",
    "location",
    "date",
    "time",
    "mode",
    "audience",
    "organizer",
  ];

  for (const field of requiredFields) {
    const value = doc[field];
    if (typeof value !== "string" || value.trim().length === 0) {
      return next(new Error(`${String(field)} is required and cannot be empty`));
    }
  }

  if (!Array.isArray(doc.agenda) || doc.agenda.every((item) => typeof item === "string" && item.trim().length > 0) === false) {
    return next(new Error("Agenda must contain non-empty strings"));
  }

  if (!Array.isArray(doc.tags) || doc.tags.every((item) => typeof item === "string" && item.trim().length > 0) === false) {
    return next(new Error("Tags must contain non-empty strings"));
  }

  return next();
});

export const Event: Model<IEvent> =
  (mongoose.models.Event as Model<IEvent>) || mongoose.model<IEvent>("Event", eventSchema);
