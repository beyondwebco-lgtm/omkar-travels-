import {
  BUSINESS_CONFIG,
  LUXURY_DURATION_OPTIONS,
  LUXURY_EVENT_TYPES,
  TRIP_TYPES,
  type LuxuryEventType,
  type TripType,
} from "@/config/business";
import {
  AIRPORT_TRANSFER_TYPES,
  type AirportTransferType,
} from "@/config/airport";
import {
  WEDDING_BOOKING_EVENT_TYPES,
  type WeddingBookingEventType,
} from "@/config/wedding";
import {
  DOCTOR_TRANSPORT_FREQUENCIES,
  DOCTOR_TRANSPORT_TYPES,
  type DoctorTransportFrequency,
  type DoctorTransportType,
} from "@/config/doctor";
import {
  LUXURY_OTHER_VEHICLE_LABEL,
  LUXURY_OTHER_VEHICLE_SLUG,
  LUXURY_VEHICLES,
  VEHICLES,
} from "@/config/fleet";

export interface BookingFormInput {
  customerName: string;
  mobileNumber: string;
  pickupLocation: string;
  dropLocation: string;
  journeyDate: string;
  pickupTime: string;
  returnDate?: string;
  vehicleSlug: string;
  passengers: string;
  tripType: string;
}

export interface ContactFormInput {
  customerName: string;
  mobileNumber: string;
  subject: string;
  message: string;
}

export type ValidationErrors<T extends string> = Partial<Record<T, string>>;

const CONTROL_CHARS_REGEX = /[\u0000-\u001F\u007F]/g;
const DANGEROUS_PATTERNS_REGEX =
  /(<[^>]*>|javascript:|data:text\/html|on\w+\s*=|<script|<\/script)/i;
const VALID_NAME_REGEX = /^[\p{L}\p{M}\s.'-]+$/u;
const VALID_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const VALID_TIME_REGEX = /^([01]\d|2[0-3]):([0-5]\d)$/;

/**
 * Strips control characters and collapses extraneous whitespace.
 */
export function sanitizeText(value: string): string {
  return value.replace(CONTROL_CHARS_REGEX, " ").replace(/\s+/g, " ").trim();
}

export function hasSuspiciousInput(value: string): boolean {
  return DANGEROUS_PATTERNS_REGEX.test(value);
}

/**
 * Normalizes an Indian mobile number to its 10 core digits if possible.
 * Accepts formats such as "+91 95505 51342", "919550551342", "09550551342", or "95505-51342".
 */
export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianMobile(normalizedDigits: string): boolean {
  return /^[6-9]\d{9}$/.test(normalizedDigits);
}

export function getTodayLocalDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function validateBookingForm(input: BookingFormInput): {
  valid: boolean;
  errors: ValidationErrors<keyof BookingFormInput>;
  sanitized: {
    customerName: string;
    mobileNumber: string;
    pickupLocation: string;
    dropLocation: string;
    journeyDate: string;
    pickupTime: string;
    returnDate: string;
    vehicleName: string;
    passengers: number;
    tripType: TripType;
  } | null;
} {
  const errors: ValidationErrors<keyof BookingFormInput> = {};

  const customerName = sanitizeText(input.customerName);
  const normalizedMobile = normalizeIndianMobile(input.mobileNumber);
  const pickupLocation = sanitizeText(input.pickupLocation);
  const dropLocation = sanitizeText(input.dropLocation);
  const journeyDate = sanitizeText(input.journeyDate);
  const pickupTime = sanitizeText(input.pickupTime);
  const returnDate = sanitizeText(input.returnDate ?? "");
  const vehicle = VEHICLES.find((v) => v.slug === input.vehicleSlug);
  const passengerNum = Number(input.passengers);
  const tripType = TRIP_TYPES.find((t) => t === input.tripType);

  if (!customerName || customerName.length < 2 || customerName.length > 80) {
    errors.customerName = "Please enter your name (2 to 80 characters).";
  } else if (hasSuspiciousInput(customerName) || !VALID_NAME_REGEX.test(customerName)) {
    errors.customerName =
      "Name can only contain letters, spaces, and standard punctuation (. ' -).";
  }

  if (!isValidIndianMobile(normalizedMobile)) {
    errors.mobileNumber =
      "Please enter a valid 10-digit Indian mobile number (starting with 6–9).";
  }

  if (!pickupLocation || pickupLocation.length < 2 || pickupLocation.length > 160) {
    errors.pickupLocation = "Please enter a valid pickup location.";
  } else if (hasSuspiciousInput(pickupLocation)) {
    errors.pickupLocation = "Pickup location contains unsupported characters.";
  }

  if (!dropLocation || dropLocation.length < 2 || dropLocation.length > 160) {
    errors.dropLocation = "Please enter a valid drop location.";
  } else if (hasSuspiciousInput(dropLocation)) {
    errors.dropLocation = "Drop location contains unsupported characters.";
  }

  const today = getTodayLocalDateString();
  if (!VALID_DATE_REGEX.test(journeyDate)) {
    errors.journeyDate = "Please select a valid journey date.";
  } else if (journeyDate < today) {
    errors.journeyDate = "Journey date cannot be in the past.";
  }

  if (!VALID_TIME_REGEX.test(pickupTime)) {
    errors.pickupTime = "Please select a valid pickup time.";
  }

  if (returnDate) {
    if (!VALID_DATE_REGEX.test(returnDate)) {
      errors.returnDate = "Please select a valid return date.";
    } else if (VALID_DATE_REGEX.test(journeyDate) && returnDate < journeyDate) {
      errors.returnDate = "Return date cannot precede the journey date.";
    }
  }

  if (!vehicle) {
    errors.vehicleSlug = "Please select a vehicle from our fleet.";
  }

  if (!Number.isInteger(passengerNum) || passengerNum < 1) {
    errors.passengers = "Passengers must be a positive whole number.";
  } else if (passengerNum > 100) {
    errors.passengers = "Please enter a passenger count up to 100 (or contact us for multi-bus groups).";
  } else if (vehicle?.maxPassengers !== null && vehicle !== undefined && passengerNum > vehicle.maxPassengers) {
    errors.passengers = `${vehicle.shortName} supports up to ${vehicle.maxPassengers} passengers (+1 driver). Please choose a larger vehicle or adjust passenger count.`;
  }

  if (!tripType) {
    errors.tripType = "Please select a trip type.";
  }

  if (Object.keys(errors).length > 0 || !vehicle || !tripType) {
    return { valid: false, errors, sanitized: null };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      customerName,
      mobileNumber: `+91 ${normalizedMobile.slice(0, 5)} ${normalizedMobile.slice(5)}`,
      pickupLocation,
      dropLocation,
      journeyDate,
      pickupTime,
      returnDate: returnDate || "Not specified",
      vehicleName: vehicle.name,
      passengers: passengerNum,
      tripType,
    },
  };
}

export function buildBookingWhatsAppUrl(data: {
  customerName: string;
  mobileNumber: string;
  pickupLocation: string;
  dropLocation: string;
  journeyDate: string;
  pickupTime: string;
  returnDate: string;
  vehicleName: string;
  passengers: number;
  tripType: TripType;
}): string {
  const message = [
    "Hello Omkar Travels,",
    "",
    "I would like to enquire about a vehicle booking.",
    "",
    `Name: ${data.customerName}`,
    `Mobile Number: ${data.mobileNumber}`,
    `Pickup Location: ${data.pickupLocation}`,
    `Drop Location: ${data.dropLocation}`,
    `Journey Date: ${data.journeyDate}`,
    `Pickup Time: ${data.pickupTime}`,
    `Return Date: ${data.returnDate}`,
    `Vehicle: ${data.vehicleName}`,
    `Passengers: ${data.passengers}`,
    `Trip Type: ${data.tripType}`,
    "",
    "Please share the availability and quotation.",
  ].join("\n");

  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function validateContactForm(input: ContactFormInput): {
  valid: boolean;
  errors: ValidationErrors<keyof ContactFormInput>;
  sanitized: {
    customerName: string;
    mobileNumber: string;
    subject: string;
    message: string;
  } | null;
} {
  const errors: ValidationErrors<keyof ContactFormInput> = {};

  const customerName = sanitizeText(input.customerName);
  const normalizedMobile = normalizeIndianMobile(input.mobileNumber);
  const subject = sanitizeText(input.subject);
  const message = sanitizeText(input.message);

  if (!customerName || customerName.length < 2 || customerName.length > 80) {
    errors.customerName = "Please enter your name (2 to 80 characters).";
  } else if (hasSuspiciousInput(customerName) || !VALID_NAME_REGEX.test(customerName)) {
    errors.customerName =
      "Name can only contain letters, spaces, and standard punctuation (. ' -).";
  }

  if (!isValidIndianMobile(normalizedMobile)) {
    errors.mobileNumber =
      "Please enter a valid 10-digit Indian mobile number (starting with 6–9).";
  }

  if (!subject || subject.length < 3 || subject.length > 120) {
    errors.subject = "Please enter a brief subject (3 to 120 characters).";
  } else if (hasSuspiciousInput(subject)) {
    errors.subject = "Subject contains unsupported characters.";
  }

  if (!message || message.length < 10 || message.length > 800) {
    errors.message = "Please enter your enquiry message (10 to 800 characters).";
  } else if (hasSuspiciousInput(message)) {
    errors.message = "Message contains unsupported characters.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors, sanitized: null };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      customerName,
      mobileNumber: `+91 ${normalizedMobile.slice(0, 5)} ${normalizedMobile.slice(5)}`,
      subject,
      message,
    },
  };
}

export function buildContactWhatsAppUrl(data: {
  customerName: string;
  mobileNumber: string;
  subject: string;
  message: string;
}): string {
  const message = [
    "Hello Omkar Travels,",
    "",
    "I have a travel enquiry:",
    "",
    `Name: ${data.customerName}`,
    `Mobile Number: ${data.mobileNumber}`,
    `Subject: ${data.subject}`,
    `Message: ${data.message}`,
  ].join("\n");

  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildVehicleWhatsAppUrl(vehicleName: string): string {
  const message = [
    "Hello Omkar Travels,",
    "",
    `I would like to enquire about availability and a quotation for the ${vehicleName}.`,
  ].join("\n");
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildDestinationWhatsAppUrl(destinationName: string): string {
  const message = [
    "Hello Omkar Travels,",
    "",
    `I would like to enquire about a vehicle booking for a trip to ${destinationName}. Please share vehicle options and quotation.`,
  ].join("\n");
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface LuxuryBookingFormInput {
  customerName: string;
  mobileNumber: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  preferredVehicleSlug: string;
  requiredDuration: string;
  numberOfVehicles: string;
  additionalRequirements?: string;
}

export function validateLuxuryBookingForm(input: LuxuryBookingFormInput): {
  valid: boolean;
  errors: ValidationErrors<keyof LuxuryBookingFormInput>;
  sanitized: {
    customerName: string;
    mobileNumber: string;
    eventType: LuxuryEventType;
    eventDate: string;
    eventLocation: string;
    preferredVehicleName: string;
    requiredDuration: string;
    numberOfVehicles: number;
    additionalRequirements: string;
  } | null;
} {
  const errors: ValidationErrors<keyof LuxuryBookingFormInput> = {};

  const customerName = sanitizeText(input.customerName);
  const normalizedMobile = normalizeIndianMobile(input.mobileNumber);
  const eventType = LUXURY_EVENT_TYPES.find((t) => t === input.eventType);
  const eventDate = sanitizeText(input.eventDate);
  const eventLocation = sanitizeText(input.eventLocation);
  const requiredDuration = sanitizeText(input.requiredDuration);
  const numVehicles = Number(input.numberOfVehicles);
  const additionalRequirements = sanitizeText(input.additionalRequirements ?? "");

  const matchedLuxuryVehicle =
    input.preferredVehicleSlug === LUXURY_OTHER_VEHICLE_SLUG
      ? { name: LUXURY_OTHER_VEHICLE_LABEL }
      : LUXURY_VEHICLES.find((v) => v.slug === input.preferredVehicleSlug);

  if (!customerName || customerName.length < 2 || customerName.length > 80) {
    errors.customerName = "Please enter your name (2 to 80 characters).";
  } else if (hasSuspiciousInput(customerName) || !VALID_NAME_REGEX.test(customerName)) {
    errors.customerName =
      "Name can only contain letters, spaces, and standard punctuation (. ' -).";
  }

  if (!isValidIndianMobile(normalizedMobile)) {
    errors.mobileNumber =
      "Please enter a valid 10-digit Indian mobile number (starting with 6–9).";
  }

  if (!eventType) {
    errors.eventType = "Please select an event type.";
  }

  const today = getTodayLocalDateString();
  if (!VALID_DATE_REGEX.test(eventDate)) {
    errors.eventDate = "Please select a valid event date.";
  } else if (eventDate < today) {
    errors.eventDate = "Event date cannot be in the past.";
  }

  if (!eventLocation || eventLocation.length < 2 || eventLocation.length > 160) {
    errors.eventLocation = "Please enter the event venue or location.";
  } else if (hasSuspiciousInput(eventLocation)) {
    errors.eventLocation = "Event location contains unsupported characters.";
  }

  if (!matchedLuxuryVehicle) {
    errors.preferredVehicleSlug = "Please select a luxury vehicle option.";
  }

  const isKnownDuration = LUXURY_DURATION_OPTIONS.some(
    (d) => d === requiredDuration
  );
  if (!requiredDuration || (!isKnownDuration && requiredDuration.length < 2)) {
    errors.requiredDuration = "Please select the required duration.";
  } else if (hasSuspiciousInput(requiredDuration)) {
    errors.requiredDuration = "Duration contains unsupported characters.";
  }

  if (!Number.isInteger(numVehicles) || numVehicles < 1 || numVehicles > 20) {
    errors.numberOfVehicles = "Number of vehicles must be between 1 and 20.";
  }

  if (additionalRequirements.length > 500) {
    errors.additionalRequirements =
      "Additional requirements must be 500 characters or fewer.";
  } else if (
    additionalRequirements &&
    hasSuspiciousInput(additionalRequirements)
  ) {
    errors.additionalRequirements =
      "Additional requirements contain unsupported characters.";
  }

  if (
    Object.keys(errors).length > 0 ||
    !eventType ||
    !matchedLuxuryVehicle
  ) {
    return { valid: false, errors, sanitized: null };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      customerName,
      mobileNumber: `+91 ${normalizedMobile.slice(0, 5)} ${normalizedMobile.slice(5)}`,
      eventType,
      eventDate,
      eventLocation,
      preferredVehicleName: matchedLuxuryVehicle.name,
      requiredDuration,
      numberOfVehicles: numVehicles,
      additionalRequirements: additionalRequirements || "None specified",
    },
  };
}

export function buildLuxuryBookingMessage(data: {
  customerName: string;
  mobileNumber: string;
  eventType: LuxuryEventType;
  eventDate: string;
  eventLocation: string;
  preferredVehicleName: string;
  requiredDuration: string;
  numberOfVehicles: number;
  additionalRequirements: string;
}): string {
  return [
    "Hello Omkar Travels,",
    "",
    "I would like to enquire about a Luxury & Event Vehicle booking.",
    "",
    `Name: ${data.customerName}`,
    `Mobile Number: ${data.mobileNumber}`,
    `Event Type: ${data.eventType}`,
    `Event Date: ${data.eventDate}`,
    `Event Location: ${data.eventLocation}`,
    `Preferred Luxury Vehicle: ${data.preferredVehicleName}`,
    `Required Duration: ${data.requiredDuration}`,
    `Number of Vehicles: ${data.numberOfVehicles}`,
    `Additional Requirements: ${data.additionalRequirements}`,
    "",
    "Please share availability and a customized quotation.",
  ].join("\n");
}

export function buildLuxuryBookingWhatsAppUrl(data: {
  customerName: string;
  mobileNumber: string;
  eventType: LuxuryEventType;
  eventDate: string;
  eventLocation: string;
  preferredVehicleName: string;
  requiredDuration: string;
  numberOfVehicles: number;
  additionalRequirements: string;
}): string {
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    buildLuxuryBookingMessage(data)
  )}`;
}

export function buildLuxuryVehicleWhatsAppUrl(
  vehicleName: string,
  eventHint?: string
): string {
  const message = [
    "Hello Omkar Travels,",
    "",
    `I would like to enquire about ${vehicleName} for a luxury/event booking${
      eventHint ? ` (${eventHint})` : ""
    }. Please share availability and quotation.`,
  ].join("\n");
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export interface AirportTransferFormInput {
  customerName: string;
  mobileNumber: string;
  transferType: string;
  pickupLocation: string;
  dropLocation: string;
  travelDate: string;
  pickupTime: string;
  flightNumber?: string;
  flightTiming?: string;
  passengers: string;
  luggageCount: string;
  preferredVehicleSlug: string;
  returnDate?: string;
  returnTime?: string;
  additionalRequirements?: string;
}

export function validateAirportTransferForm(input: AirportTransferFormInput): {
  valid: boolean;
  errors: ValidationErrors<keyof AirportTransferFormInput>;
  sanitized: {
    customerName: string;
    mobileNumber: string;
    transferType: AirportTransferType;
    pickupLocation: string;
    dropLocation: string;
    travelDate: string;
    pickupTime: string;
    flightNumber: string;
    flightTiming: string;
    passengers: number;
    luggageCount: number;
    preferredVehicleName: string;
    returnDate: string;
    returnTime: string;
    additionalRequirements: string;
  } | null;
} {
  const errors: ValidationErrors<keyof AirportTransferFormInput> = {};

  const customerName = sanitizeText(input.customerName);
  const normalizedMobile = normalizeIndianMobile(input.mobileNumber);
  const transferType = AIRPORT_TRANSFER_TYPES.find(
    (t) => t === input.transferType
  );
  const pickupLocation = sanitizeText(input.pickupLocation);
  const dropLocation = sanitizeText(input.dropLocation);
  const travelDate = sanitizeText(input.travelDate);
  const pickupTime = sanitizeText(input.pickupTime);
  const flightNumber = sanitizeText(input.flightNumber ?? "");
  const flightTiming = sanitizeText(input.flightTiming ?? "");
  const passengerNum = Number(input.passengers);
  const luggageNum = Number(input.luggageCount);
  const returnDate = sanitizeText(input.returnDate ?? "");
  const returnTime = sanitizeText(input.returnTime ?? "");
  const additionalRequirements = sanitizeText(input.additionalRequirements ?? "");

  const vehicle = VEHICLES.find((v) => v.slug === input.preferredVehicleSlug);

  if (!customerName || customerName.length < 2 || customerName.length > 80) {
    errors.customerName = "Please enter your name (2 to 80 characters).";
  } else if (hasSuspiciousInput(customerName) || !VALID_NAME_REGEX.test(customerName)) {
    errors.customerName =
      "Name can only contain letters, spaces, and standard punctuation (. ' -).";
  }

  if (!isValidIndianMobile(normalizedMobile)) {
    errors.mobileNumber =
      "Please enter a valid 10-digit Indian mobile number (starting with 6–9).";
  }

  if (!transferType) {
    errors.transferType = "Please select an airport transfer type.";
  }

  if (!pickupLocation || pickupLocation.length < 2 || pickupLocation.length > 180) {
    errors.pickupLocation = "Please enter your pickup location (at least 2 characters).";
  } else if (hasSuspiciousInput(pickupLocation)) {
    errors.pickupLocation = "Pickup location contains unsupported characters.";
  }

  if (!dropLocation || dropLocation.length < 2 || dropLocation.length > 180) {
    errors.dropLocation = "Please enter your drop location (at least 2 characters).";
  } else if (hasSuspiciousInput(dropLocation)) {
    errors.dropLocation = "Drop location contains unsupported characters.";
  }

  const today = getTodayLocalDateString();
  if (!VALID_DATE_REGEX.test(travelDate)) {
    errors.travelDate = "Please select a valid travel date.";
  } else if (travelDate < today) {
    errors.travelDate = "Travel date cannot be in the past.";
  }

  if (!VALID_TIME_REGEX.test(pickupTime)) {
    errors.pickupTime = "Please select a valid pickup time.";
  }

  if (flightNumber && (flightNumber.length > 30 || hasSuspiciousInput(flightNumber))) {
    errors.flightNumber = "Please enter a valid flight number (up to 30 characters).";
  }

  if (flightTiming && !VALID_TIME_REGEX.test(flightTiming)) {
    errors.flightTiming = "Please select a valid flight arrival or departure time.";
  }

  if (!vehicle) {
    errors.preferredVehicleSlug = "Please select a vehicle from our fleet.";
  }

  if (!Number.isInteger(passengerNum) || passengerNum < 1 || passengerNum > 60) {
    errors.passengers = "Passengers must be a positive whole number between 1 and 60.";
  } else if (vehicle?.maxPassengers && passengerNum > vehicle.maxPassengers) {
    errors.passengers = `${vehicle.name} accommodates up to ${vehicle.maxPassengers} passengers. Please select a larger vehicle.`;
  }

  if (!Number.isInteger(luggageNum) || luggageNum < 0 || luggageNum > 100) {
    errors.luggageCount = "Luggage count must be a whole number (0 or more).";
  }

  if (transferType === "Round Trip") {
    if (!VALID_DATE_REGEX.test(returnDate)) {
      errors.returnDate = "Please select a return date for your round trip.";
    } else if (VALID_DATE_REGEX.test(travelDate) && returnDate < travelDate) {
      errors.returnDate = "Return date cannot precede the travel date.";
    }

    if (!VALID_TIME_REGEX.test(returnTime)) {
      errors.returnTime = "Please select a return time for your round trip.";
    }
  }

  if (additionalRequirements.length > 500) {
    errors.additionalRequirements =
      "Additional requirements must be 500 characters or fewer.";
  } else if (
    additionalRequirements &&
    hasSuspiciousInput(additionalRequirements)
  ) {
    errors.additionalRequirements =
      "Additional requirements contain unsupported characters.";
  }

  if (Object.keys(errors).length > 0 || !transferType || !vehicle) {
    return { valid: false, errors, sanitized: null };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      customerName,
      mobileNumber: `+91 ${normalizedMobile.slice(0, 5)} ${normalizedMobile.slice(5)}`,
      transferType,
      pickupLocation,
      dropLocation,
      travelDate,
      pickupTime,
      flightNumber: flightNumber || "Not provided",
      flightTiming: flightTiming || "Not specified",
      passengers: passengerNum,
      luggageCount: luggageNum,
      preferredVehicleName: vehicle.name,
      returnDate: returnDate || "",
      returnTime: returnTime || "",
      additionalRequirements: additionalRequirements || "None specified",
    },
  };
}

export function buildAirportTransferMessage(data: {
  customerName: string;
  mobileNumber: string;
  transferType: AirportTransferType;
  pickupLocation: string;
  dropLocation: string;
  travelDate: string;
  pickupTime: string;
  flightNumber: string;
  flightTiming: string;
  passengers: number;
  luggageCount: number;
  preferredVehicleName: string;
  returnDate: string;
  returnTime: string;
  additionalRequirements: string;
}): string {
  const lines = [
    "Hello Omkar Travels,",
    "",
    "I would like to book an airport transfer.",
    "",
    `Name: ${data.customerName}`,
    `Mobile Number: ${data.mobileNumber}`,
    `Transfer Type: ${data.transferType}`,
    `Pickup Location: ${data.pickupLocation}`,
    `Drop Location: ${data.dropLocation}`,
    `Travel Date: ${data.travelDate}`,
    `Pickup Time: ${data.pickupTime}`,
    `Flight Number: ${data.flightNumber}`,
    `Flight Timing: ${data.flightTiming}`,
    `Passengers: ${data.passengers}`,
    `Luggage: ${data.luggageCount}`,
    `Preferred Vehicle: ${data.preferredVehicleName}`,
  ];

  if (data.transferType === "Round Trip" && data.returnDate) {
    lines.push(
      `Return Date & Time: ${data.returnDate}${data.returnTime ? ` at ${data.returnTime}` : ""}`
    );
  }

  lines.push(`Additional Requirements: ${data.additionalRequirements}`);
  lines.push("");
  lines.push("Please confirm availability and pricing.");

  return lines.join("\n");
}

export function buildAirportTransferWhatsAppUrl(data: {
  customerName: string;
  mobileNumber: string;
  transferType: AirportTransferType;
  pickupLocation: string;
  dropLocation: string;
  travelDate: string;
  pickupTime: string;
  flightNumber: string;
  flightTiming: string;
  passengers: number;
  luggageCount: number;
  preferredVehicleName: string;
  returnDate: string;
  returnTime: string;
  additionalRequirements: string;
}): string {
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    buildAirportTransferMessage(data)
  )}`;
}

export interface WeddingBookingFormInput {
  customerName: string;
  mobileNumber: string;
  eventType: string;
  eventDate: string;
  eventTime: string;
  eventVenue: string;
  pickupLocation: string;
  dropLocation: string;
  preferredLuxuryCarSlug: string;
  numberOfVehicles: string;
  requiredDuration: string;
  decorationRequired: string;
  guestTransportRequired: string;
  additionalRequirements?: string;
}

export function validateWeddingBookingForm(input: WeddingBookingFormInput): {
  valid: boolean;
  errors: ValidationErrors<keyof WeddingBookingFormInput>;
  sanitized: {
    customerName: string;
    mobileNumber: string;
    eventType: WeddingBookingEventType;
    eventDate: string;
    eventTime: string;
    eventVenue: string;
    pickupLocation: string;
    dropLocation: string;
    preferredLuxuryCarName: string;
    numberOfVehicles: number;
    requiredDuration: string;
    decorationRequired: "Yes" | "No";
    guestTransportRequired: "Yes" | "No";
    additionalRequirements: string;
  } | null;
} {
  const errors: ValidationErrors<keyof WeddingBookingFormInput> = {};

  const customerName = sanitizeText(input.customerName);
  const normalizedMobile = normalizeIndianMobile(input.mobileNumber);
  const eventType = WEDDING_BOOKING_EVENT_TYPES.find(
    (t) => t === input.eventType
  );
  const eventDate = sanitizeText(input.eventDate);
  const eventTime = sanitizeText(input.eventTime);
  const eventVenue = sanitizeText(input.eventVenue);
  const pickupLocation = sanitizeText(input.pickupLocation);
  const dropLocation = sanitizeText(input.dropLocation);
  const numVehicles = Number(input.numberOfVehicles);
  const requiredDuration = sanitizeText(input.requiredDuration);
  const decorationRequired =
    input.decorationRequired === "Yes"
      ? "Yes"
      : input.decorationRequired === "No"
        ? "No"
        : null;
  const guestTransportRequired =
    input.guestTransportRequired === "Yes"
      ? "Yes"
      : input.guestTransportRequired === "No"
        ? "No"
        : null;
  const additionalRequirements = sanitizeText(input.additionalRequirements ?? "");

  const matchedLuxuryVehicle =
    input.preferredLuxuryCarSlug === LUXURY_OTHER_VEHICLE_SLUG
      ? { name: LUXURY_OTHER_VEHICLE_LABEL }
      : LUXURY_VEHICLES.find((v) => v.slug === input.preferredLuxuryCarSlug);

  if (!customerName || customerName.length < 2 || customerName.length > 80) {
    errors.customerName = "Please enter your name (2 to 80 characters).";
  } else if (hasSuspiciousInput(customerName) || !VALID_NAME_REGEX.test(customerName)) {
    errors.customerName =
      "Name can only contain letters, spaces, and standard punctuation (. ' -).";
  }

  if (!isValidIndianMobile(normalizedMobile)) {
    errors.mobileNumber =
      "Please enter a valid 10-digit Indian mobile number (starting with 6–9).";
  }

  if (!eventType) {
    errors.eventType = "Please select an event type.";
  }

  const today = getTodayLocalDateString();
  if (!VALID_DATE_REGEX.test(eventDate)) {
    errors.eventDate = "Please select a valid event date.";
  } else if (eventDate < today) {
    errors.eventDate = "Event date cannot be in the past.";
  }

  if (!VALID_TIME_REGEX.test(eventTime)) {
    errors.eventTime = "Please select a valid event time.";
  }

  if (!eventVenue || eventVenue.length < 2 || eventVenue.length > 180) {
    errors.eventVenue = "Please enter the event venue or hall name.";
  } else if (hasSuspiciousInput(eventVenue)) {
    errors.eventVenue = "Event venue contains unsupported characters.";
  }

  if (!pickupLocation || pickupLocation.length < 2 || pickupLocation.length > 180) {
    errors.pickupLocation = "Please enter the pickup location.";
  } else if (hasSuspiciousInput(pickupLocation)) {
    errors.pickupLocation = "Pickup location contains unsupported characters.";
  }

  if (!dropLocation || dropLocation.length < 2 || dropLocation.length > 180) {
    errors.dropLocation = "Please enter the drop location.";
  } else if (hasSuspiciousInput(dropLocation)) {
    errors.dropLocation = "Drop location contains unsupported characters.";
  }

  if (!matchedLuxuryVehicle) {
    errors.preferredLuxuryCarSlug = "Please select a luxury car option.";
  }

  if (!Number.isInteger(numVehicles) || numVehicles < 1 || numVehicles > 50) {
    errors.numberOfVehicles = "Number of vehicles must be between 1 and 50.";
  }

  const isKnownDuration = LUXURY_DURATION_OPTIONS.some(
    (d) => d === requiredDuration
  );
  if (!requiredDuration || (!isKnownDuration && requiredDuration.length < 2)) {
    errors.requiredDuration = "Please select the required duration.";
  } else if (hasSuspiciousInput(requiredDuration)) {
    errors.requiredDuration = "Duration contains unsupported characters.";
  }

  if (!decorationRequired) {
    errors.decorationRequired = "Please select whether car decoration is required.";
  }

  if (!guestTransportRequired) {
    errors.guestTransportRequired =
      "Please select whether guest transportation is required.";
  }

  if (additionalRequirements.length > 500) {
    errors.additionalRequirements =
      "Additional requirements must be 500 characters or fewer.";
  } else if (
    additionalRequirements &&
    hasSuspiciousInput(additionalRequirements)
  ) {
    errors.additionalRequirements =
      "Additional requirements contain unsupported characters.";
  }

  if (
    Object.keys(errors).length > 0 ||
    !eventType ||
    !matchedLuxuryVehicle ||
    !decorationRequired ||
    !guestTransportRequired
  ) {
    return { valid: false, errors, sanitized: null };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      customerName,
      mobileNumber: `+91 ${normalizedMobile.slice(0, 5)} ${normalizedMobile.slice(5)}`,
      eventType,
      eventDate,
      eventTime,
      eventVenue,
      pickupLocation,
      dropLocation,
      preferredLuxuryCarName: matchedLuxuryVehicle.name,
      numberOfVehicles: numVehicles,
      requiredDuration,
      decorationRequired,
      guestTransportRequired,
      additionalRequirements: additionalRequirements || "None specified",
    },
  };
}

export function buildWeddingBookingMessage(data: {
  customerName: string;
  mobileNumber: string;
  eventType: WeddingBookingEventType;
  eventDate: string;
  eventTime: string;
  eventVenue: string;
  pickupLocation: string;
  dropLocation: string;
  preferredLuxuryCarName: string;
  numberOfVehicles: number;
  requiredDuration: string;
  decorationRequired: "Yes" | "No";
  guestTransportRequired: "Yes" | "No";
  additionalRequirements: string;
}): string {
  return [
    "Hello Omkar Travels,",
    "",
    "I would like to enquire about a Wedding & Special Event Vehicle booking.",
    "",
    `Name: ${data.customerName}`,
    `Mobile Number: ${data.mobileNumber}`,
    `Event Type: ${data.eventType}`,
    `Event Date: ${data.eventDate}`,
    `Event Time: ${data.eventTime}`,
    `Event Venue: ${data.eventVenue}`,
    `Pickup Location: ${data.pickupLocation}`,
    `Drop Location: ${data.dropLocation}`,
    `Preferred Luxury Car: ${data.preferredLuxuryCarName}`,
    `Number of Vehicles: ${data.numberOfVehicles}`,
    `Required Duration: ${data.requiredDuration}`,
    `Car Decoration Required: ${data.decorationRequired}`,
    `Guest Transportation Required: ${data.guestTransportRequired}`,
    `Additional Requirements: ${data.additionalRequirements}`,
    "",
    "Please share availability and quotation.",
  ].join("\n");
}

export function buildWeddingBookingWhatsAppUrl(data: {
  customerName: string;
  mobileNumber: string;
  eventType: WeddingBookingEventType;
  eventDate: string;
  eventTime: string;
  eventVenue: string;
  pickupLocation: string;
  dropLocation: string;
  preferredLuxuryCarName: string;
  numberOfVehicles: number;
  requiredDuration: string;
  decorationRequired: "Yes" | "No";
  guestTransportRequired: "Yes" | "No";
  additionalRequirements: string;
}): string {
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    buildWeddingBookingMessage(data)
  )}`;
}

export interface DoctorBookingFormInput {
  fullName: string;
  mobileNumber: string;
  hospitalName: string;
  pickupLocation: string;
  dropLocation: string;
  transportationType: string;
  preferredVehicleSlug: string;
  travelDate: string;
  pickupTime: string;
  returnTime?: string;
  passengers: string;
  frequency: string;
  additionalRequirements?: string;
}

export function validateDoctorBookingForm(input: DoctorBookingFormInput): {
  valid: boolean;
  errors: ValidationErrors<keyof DoctorBookingFormInput>;
  sanitized: {
    fullName: string;
    mobileNumber: string;
    hospitalName: string;
    pickupLocation: string;
    dropLocation: string;
    transportationType: DoctorTransportType;
    preferredVehicleName: string;
    travelDate: string;
    pickupTime: string;
    returnTime: string;
    passengers: number;
    frequency: DoctorTransportFrequency;
    additionalRequirements: string;
  } | null;
} {
  const errors: ValidationErrors<keyof DoctorBookingFormInput> = {};

  const fullName = sanitizeText(input.fullName);
  const normalizedMobile = normalizeIndianMobile(input.mobileNumber);
  const hospitalName = sanitizeText(input.hospitalName);
  const pickupLocation = sanitizeText(input.pickupLocation);
  const dropLocation = sanitizeText(input.dropLocation);
  const transportationType = DOCTOR_TRANSPORT_TYPES.find(
    (t) => t === input.transportationType
  );
  const travelDate = sanitizeText(input.travelDate);
  const pickupTime = sanitizeText(input.pickupTime);
  const returnTime = sanitizeText(input.returnTime ?? "");
  const passengerNum = Number(input.passengers);
  const frequency = DOCTOR_TRANSPORT_FREQUENCIES.find(
    (f) => f === input.frequency
  );
  const additionalRequirements = sanitizeText(input.additionalRequirements ?? "");

  const vehicle = VEHICLES.find((v) => v.slug === input.preferredVehicleSlug);

  if (!fullName || fullName.length < 2 || fullName.length > 80) {
    errors.fullName = "Please enter your full name (2 to 80 characters).";
  } else if (hasSuspiciousInput(fullName) || !VALID_NAME_REGEX.test(fullName)) {
    errors.fullName =
      "Name can only contain letters, spaces, and standard punctuation (. ' -).";
  }

  if (!isValidIndianMobile(normalizedMobile)) {
    errors.mobileNumber =
      "Please enter a valid 10-digit Indian mobile number (starting with 6–9).";
  }

  if (!hospitalName || hospitalName.length < 2 || hospitalName.length > 160) {
    errors.hospitalName = "Please enter the hospital, clinic, or organization name.";
  } else if (hasSuspiciousInput(hospitalName)) {
    errors.hospitalName = "Hospital or clinic name contains unsupported characters.";
  }

  if (!pickupLocation || pickupLocation.length < 2 || pickupLocation.length > 180) {
    errors.pickupLocation = "Please enter your pickup location.";
  } else if (hasSuspiciousInput(pickupLocation)) {
    errors.pickupLocation = "Pickup location contains unsupported characters.";
  }

  if (!dropLocation || dropLocation.length < 2 || dropLocation.length > 180) {
    errors.dropLocation = "Please enter your drop location.";
  } else if (hasSuspiciousInput(dropLocation)) {
    errors.dropLocation = "Drop location contains unsupported characters.";
  }

  if (!transportationType) {
    errors.transportationType = "Please select a transportation type.";
  }

  if (!vehicle) {
    errors.preferredVehicleSlug = "Please select a vehicle from our fleet.";
  }

  const today = getTodayLocalDateString();
  if (!VALID_DATE_REGEX.test(travelDate)) {
    errors.travelDate = "Please select a valid travel date.";
  } else if (travelDate < today) {
    errors.travelDate = "Travel date cannot be in the past.";
  }

  if (!VALID_TIME_REGEX.test(pickupTime)) {
    errors.pickupTime = "Please select a valid pickup time.";
  }

  if (returnTime && !VALID_TIME_REGEX.test(returnTime)) {
    errors.returnTime = "Please select a valid return time.";
  }

  if (!Number.isInteger(passengerNum) || passengerNum < 1 || passengerNum > 60) {
    errors.passengers = "Passengers must be a positive whole number between 1 and 60.";
  } else if (vehicle?.maxPassengers && passengerNum > vehicle.maxPassengers) {
    errors.passengers = `${vehicle.name} accommodates up to ${vehicle.maxPassengers} passengers. Please choose a larger vehicle.`;
  }

  if (!frequency) {
    errors.frequency = "Please select a transportation frequency.";
  }

  if (additionalRequirements.length > 500) {
    errors.additionalRequirements =
      "Additional requirements must be 500 characters or fewer.";
  } else if (
    additionalRequirements &&
    hasSuspiciousInput(additionalRequirements)
  ) {
    errors.additionalRequirements =
      "Additional requirements contain unsupported characters.";
  }

  if (
    Object.keys(errors).length > 0 ||
    !transportationType ||
    !vehicle ||
    !frequency
  ) {
    return { valid: false, errors, sanitized: null };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      fullName,
      mobileNumber: `+91 ${normalizedMobile.slice(0, 5)} ${normalizedMobile.slice(5)}`,
      hospitalName,
      pickupLocation,
      dropLocation,
      transportationType,
      preferredVehicleName: vehicle.name,
      travelDate,
      pickupTime,
      returnTime: returnTime || "Not specified",
      passengers: passengerNum,
      frequency,
      additionalRequirements: additionalRequirements || "None specified",
    },
  };
}

export function buildDoctorBookingMessage(data: {
  fullName: string;
  mobileNumber: string;
  hospitalName: string;
  pickupLocation: string;
  dropLocation: string;
  transportationType: DoctorTransportType;
  preferredVehicleName: string;
  travelDate: string;
  pickupTime: string;
  returnTime: string;
  passengers: number;
  frequency: DoctorTransportFrequency;
  additionalRequirements: string;
}): string {
  return [
    "Hello Omkar Travels,",
    "",
    "I would like to enquire about Doctor & Healthcare Professional Transportation.",
    "",
    `Name: ${data.fullName}`,
    `Mobile Number: ${data.mobileNumber}`,
    `Hospital / Clinic: ${data.hospitalName}`,
    `Pickup Location: ${data.pickupLocation}`,
    `Drop Location: ${data.dropLocation}`,
    `Transportation Type: ${data.transportationType}`,
    `Preferred Vehicle: ${data.preferredVehicleName}`,
    `Travel Date: ${data.travelDate}`,
    `Pickup Time: ${data.pickupTime}`,
    `Return Time: ${data.returnTime}`,
    `Passengers: ${data.passengers}`,
    `Frequency: ${data.frequency}`,
    `Additional Requirements: ${data.additionalRequirements}`,
    "",
    "Please share availability and a customized quotation.",
  ].join("\n");
}

export function buildDoctorBookingWhatsAppUrl(data: {
  fullName: string;
  mobileNumber: string;
  hospitalName: string;
  pickupLocation: string;
  dropLocation: string;
  transportationType: DoctorTransportType;
  preferredVehicleName: string;
  travelDate: string;
  pickupTime: string;
  returnTime: string;
  passengers: number;
  frequency: DoctorTransportFrequency;
  additionalRequirements: string;
}): string {
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    buildDoctorBookingMessage(data)
  )}`;
}
