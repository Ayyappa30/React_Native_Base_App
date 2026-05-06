import * as Yup from 'yup';

export const getFarmerSignUpValidationSchema = (
  t: (key: string) => string,
) =>
  Yup.object({
    name: Yup.string().trim().required('Name is required'),
    email: Yup.string()
      .trim()
      .email('Invalid email address')
      .nullable()
      .transform(value => value || ''),
    mobile: Yup.string()
      .trim()
      .matches(/^\+?\d{8,15}$/, 'Invalid mobile number')
      .required('Mobile number is required'),
  });
