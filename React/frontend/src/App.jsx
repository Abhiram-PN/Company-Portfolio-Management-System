import CompanyForm from "./components/CompanyForm";
import CompanyList from "./components/CompanyList";

function App() {
  return (
    <div className="container">
      <h1>Company Portfolio Management System</h1>
      <div className="card"><CompanyForm /></div>
      <div className="card"><CompanyList /></div>
    </div>
  );
}
export default App;