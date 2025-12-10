import ContactForm from "../components/contactform";
import Newsletter from "../components/Newsletter";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import RealtorSection from "../components/realtorsection";
import AboutUs from "../components/Aboutus";
import ProjectsSection from "../components/projectsection";
import ClientsSection from "../components/ClientsSection";
import FooterSection from "../components/foot";

const LandingPage = () => {
  return (
    <div>
      <Navbar />
      <div id="home"><Hero /></div>
      <div id="services"><RealtorSection /></div>
      <div id="about"><AboutUs /></div>
      <div id="projects"><ProjectsSection /></div>
      <div id="testimonials"><ClientsSection /></div>

      <div id="contact" style={{ display: "flex", justifyContent: "center", padding: "40px", background: "#3b4d66" }}>
        <ContactForm />
      </div>


      <FooterSection />
    </div>
  );
};

export default LandingPage;
