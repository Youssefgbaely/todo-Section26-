import { Field, Form, Formik } from "formik";


export default function TodoInput() {
  return (
    <div className="w-full">
        <Formik initialValues={{todo: ""}}>
            <Form className="w-full  flex  gap-1">
               <Field className="inputStyle " type="text" name="todo"/>
               <button className="border-0 bg-indigo-500 text-white rounded px-4 hover:bg-indigo-400 cursor-pointer tracking-wide font-semibold">Create</button>
            </Form>
        </Formik>
    </div>
  )
}
