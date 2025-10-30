import { Outlet } from "react-router-dom";
import logo from '../../img/logo.png'; // Importe a logo

function LayoutLogin() {
  const backgroundImage = `url("https://www.canva.com/design/DAG2wDZODpA/Ae9RLM91dO6yhz1wItsIZg/view?utm_content=DAG2wDZODpA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hb8a65c474c")`;

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        backgroundImage,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-8 col-md-6 col-lg-4 bg-white p-4 rounded shadow text-dark">
            <div className="text-center mb-4">
              <img src={logo} alt="Logo" className="rounded-circle" width="100" height="100" />
            </div>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

export default LayoutLogin;