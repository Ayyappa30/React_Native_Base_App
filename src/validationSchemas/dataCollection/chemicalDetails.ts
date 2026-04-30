import * as Yup from 'yup';

export const chemicalDetailsValidationSchema = Yup.object({
  dataUsage: Yup.string()
    .required('Data usage is required')
    .test(
      'not-empty',
      'Data usage must not be an empty string or null',
      value => value !== null && value.trim() !== ''
    ),
});