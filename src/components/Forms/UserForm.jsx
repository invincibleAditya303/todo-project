import { useState } from "react";

const formInputList = ["name", "email", "password"]

const UserForm = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    })

    const [errors, setErrors] = useState({})

    const validate = () => {
        const tempErrors = {}
        if (!form.name.trim()) tempErrors.name = "Name is required"
        if (!/\S+@\S+. \S+/ .test(form.email)) tempErrors.email = "Invalid Email"
        if (form.password.length < 6) tempErrors.password = "At least 6 characters required"

        setErrors(tempErrors)
        return Object.keys(tempErrors).length === 0
    }

    const handleFormSubmit = event => {
            event.preventDefault()
            if (!validate()) return
            alert("Submitted")       
    }

    return (
        <form onSubmit={handleFormSubmit}>
            {formInputList.map(field =>
                <div key={field}>
                    <input type={field} value={form[field]} className="border p-2 w-full mb-1" onChange={event => setForm({...form, [field]: event.target.value})} />
                    {errors[field] && <p className="text-red-500 text-xs">{errors[field]}</p>}
                </div>
            )}
            <button className="bg-green-500 text-white p-2">Submit</button>
        </form>
    )
}

export default UserForm