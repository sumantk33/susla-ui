import {
  object as zodObject,
  string as zodString,
  enum as zodEnum,
  date as zodDate,
  email as zodEmail,
  number as zodNumber,
  type infer as zodInfer,
} from "zod";

const zodAadharNumber = () => zodString()
  .min(12, "Aadhar number must be 12 digits")
  .max(12, "Aadhar number must be 12 digits")
  .regex(/^\d{12}$/, "Aadhar number must be 12 digits");


export {
  zodObject,
  zodString,
  zodEnum,
  zodDate,
  zodEmail,
  zodNumber,
  zodAadharNumber,
  type zodInfer,
};
