import * as yup from 'yup'

const passwordRgex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

export const loginValidation =  yup.object({
    userName: yup.string().required("This field is required"),
    password: yup.string().required().matches(passwordRgex , "Password must contain 8 characters, uppercase, lowercase, number and special character")
})