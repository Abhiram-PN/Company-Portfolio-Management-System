import { useState } from "react";
import axios from "axios";

function CompanyForm() {

    const [company, setCompany] = useState({
        name: "",
        industry: "",
        location: "",
        website: "",
        description: ""
    });

    const handleChange = (e) => {
        setCompany({
            ...company,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        await axios.post(
            "http://localhost:5000/companies",
            company
        );

        alert("Company Added");

        setCompany({
            name: "",
            industry: "",
            location: "",
            website: "",
            description: ""
        });
    };

    return (
        <form onSubmit={handleSubmit}>

            <h2>Add Company</h2>

            <input
                type="text"
                name="name"
                placeholder="Company Name"
                onChange={handleChange}
                value={company.name}
            />

            <input
                type="text"
                name="industry"
                placeholder="Industry"
                onChange={handleChange}
                value={company.industry}
            />

            <input
                type="text"
                name="location"
                placeholder="Location"
                onChange={handleChange}
                value={company.location}
            />

            <input
                type="text"
                name="website"
                placeholder="Website"
                onChange={handleChange}
                value={company.website}
            />

            <textarea
                name="description"
                placeholder="Description"
                onChange={handleChange}
                value={company.description}
            />

            <button type="submit">
                Add Company
            </button>

        </form>
    );
}

export default CompanyForm;