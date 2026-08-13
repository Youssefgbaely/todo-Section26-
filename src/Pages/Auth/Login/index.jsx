import { ErrorMessage, Field, Form, Formik } from "formik";
import Navbar from "../../../Component/Navbar";
import { loginValidation } from "./Validation";


export default function Login() {


  const submitHandler = (values) => {
    console.log(values)
  }


  return (
    <div className="page">
      <Navbar />
      <Formik
        initialValues={{ userName: "", password: "" }}
        validationSchema={loginValidation}
        onSubmit={submitHandler}
      >
        <Form className="flex flex-col gap-4 shadow-xl w-150 mx-auto mt-20 p-4">
          <Field type="text" name="userName" className="inputStyle" placeholder="userName"/>
          <ErrorMessage component="p" name="userName" className="text-red-600" />
          <Field type="password" name="password" className="inputStyle" placeholder="password"/>
          <ErrorMessage component="p" name="password" className="text-red-600" />
          <button type="submit" className="bg-indigo-500 text-white py-1 px-4 font-semibold rounded-md cursor-pointer">Login</button>
        </Form>
      </Formik>
    </div>
  )
}
