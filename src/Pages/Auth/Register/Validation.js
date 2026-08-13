import * as yup from 'yup'

const passwordRgex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
const emailRgex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const registerValidation = yup.object({
    userName: yup.string().required("this faild is required"),
    password: yup.string().required().matches(passwordRgex , "Password must contain 8 characters, uppercase, lowercase, number and special character"),
    email: yup.string().required("Email field is required").matches(emailRgex , "Please enter a valid email address, e.g. example@gmail.com")
})