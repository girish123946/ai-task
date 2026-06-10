import { useEffect, useState } from "react";
import { getLandingContent } from "../services/api";
import "./Home.scss";

function Home() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await getLandingContent();

      const filteredData = response.filter(
        (item) =>
          item.title &&
          item.title.trim() !== "" &&
          item.description &&
          item.description.trim() !== ""
      );

      setData(filteredData);
    } catch (error) {
      console.log("API Error:", error);
    }
  };

  return (
    <div className="page">

      {/* Hero Section */}

      <section className="hero-section">

        <div className="hero-content">
          <h1>AI Healthcare Platform</h1>

          <h3>
            Transforming Healthcare with Intelligent
            Technology and Virtual Care Solutions
          </h3>

          <p>
            Experience modern healthcare services with
            AI-powered consultation, telemedicine,
            patient monitoring, and secure medical
            record management.
          </p>

          <button className="hero-btn">
            Book Consultation
          </button>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d"
            alt="Healthcare"
          />
        </div>

      </section>

      {/* API Cards Section */}

      <section className="cards">
        {data.map((item) => (
          <div
            className="card"
            key={item.id}
          >
            <h3>{item.title}</h3>

            <p>{item.description}</p>
          </div>
        ))}
      </section>

    </div>
  );
}

export default Home;