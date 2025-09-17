import React, { useState } from "react";

function FormValidation() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        age: '',
        address: '',
        terms: false
    })

    const [errors, setErrors] = useState({})

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target

        setFormData(
            prev => ({
                ...prev,
                [name]: type === 'checkbox' ? checked : value
            })
        )
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            alert('Form Submitted Successfully!!!')
        }
    }

    const validate = () => {
        let tempErrors = {};

        if (!formData.name.trim()) {
            tempErrors.name = "Name is Required."
        }

        if (!formData.email.includes('@') && !formData.email.includes('.')) {
            tempErrors.email = "Email must contain '@' and '.'"
        }

        if (formData.password.length < 6) {
            tempErrors.password = "Password must be at least 6 characters"
        }

        if (formData.confirmPassword !== formData.password) {
            tempErrors.confirmPassword = "Passwords do not match"
        }

        const ageNum = Number(formData.age)
        if (!ageNum || ageNum < 18 || ageNum > 100) {
            tempErrors.age = "Age must be a number between 18 and 100"
        }

        if (!formData.address.trim()) {
            tempErrors.address = "Address is Required"
        }

        if (!formData.terms) {
            tempErrors.terms = "You must accept terms and conditions"
        }

        setErrors(tempErrors)

        return Object.keys(tempErrors).length === 0;
    }

    return (
        <>
            <div style={{ maxWidth: 400, margin: 'auto' }}>
                <h2>Form Validation Example</h2>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label>Name : </label><br />
                        <input name="name" value={formData.name} onChange={handleChange} />

                        {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}
                    </div>

                    <div>
                        <label>Email : </label><br />
                        <input name="email" value={formData.email} onChange={handleChange} />

                        {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
                    </div>

                    <div>
                        <label>Password : </label><br />
                        <input name="password" type="password" value={formData.password} onChange={handleChange} />

                        {errors.password && <p style={{ color: 'red' }}>{errors.password}</p>}
                    </div>

                    <div>
                        <label>Confirm Password : </label><br />
                        <input name="confirmPassword" type="password" value={formData.confirmPassword} onChange={handleChange} />

                        {errors.confirmPassword && <p style={{ color: 'red' }}>{errors.confirmPassword}</p>}
                    </div>

                    <div>
                        <label>Age : </label><br />
                        <input type="number" name="age" value={formData.age} onChange={handleChange} />

                        {errors.age && <p style={{ color: 'red' }}>{errors.age}</p>}
                    </div>



                    <div>
                        <label>Address : </label><br />
                        <textarea name="address" value={formData.address} onChange={handleChange} />

                        {errors.address && <p style={{ color: 'red' }}>{errors.address}</p>}
                    </div>

                    <div>
                        <input type="checkbox" name="terms" checked={formData.terms} onChange={handleChange} /> I Accept terms and conditions

                        {errors.terms && <p style={{ color: 'red' }}>{errors.terms}</p>}
                    </div>

                    <button type="submit" style={{ margin: 10 }}>Submit</button>
                </form>
            </div>
        </>
    )
}

export default FormValidation