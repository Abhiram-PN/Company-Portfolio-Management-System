import { useEffect, useState } from "react";
import axios from "axios";
function CompanyList() {
    const [companies, setCompanies] = useState([]);
    useEffect(() => {
        fetchCompanies();
    }, []);
    const fetchCompanies = async () => {
        const res = await axios.get(
            "http://localhost:5000/companies"
        );
        setCompanies(res.data);
    };
    const deleteCompany = async (id) => {
        await axios.delete(
            `http://localhost:5000/companies/${id}`
        );
        fetchCompanies();
    };
    return (
        <div>
            <h2>Company List</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Industry</th>
                        <th>Location</th>
                        <th>Website</th>
                        <th>Description</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {companies.map((company) => (
                        <tr key={company.id}>
                            <td>{company.name}</td>
                            <td>{company.industry}</td>
                            <td>{company.location}</td>
                            <td>{company.website}</td>
                            <td>{company.description}</td>
                            <td>
                                <button onClick={() => deleteCompany(company.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
export default CompanyList;