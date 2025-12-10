import { BrowserRouter, Routes, Route } from "react-router-dom";

// Public Pages
import Landingpage from "./Pages/Landingpage";

// Admin Pages
import Dashboard from "./Pages/Admin/Dashboard";
import ProjectsAdmin from "./Pages/Admin/projectadmin";
import ClientsAdmin from "./Pages/Admin/clientadmin";
import ContactsAdmin from "./Pages/Admin/contactadmin";
import SubscribersAdmin from "./Pages/Admin/subscriberadmin";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Landing Page */}
        <Route path="/" element={<Landingpage />} />

        {/* Admin Panel */}
        <Route path="/admin" element={<Dashboard />}>
          <Route path="projects" element={<ProjectsAdmin />} />
          <Route path="clients" element={<ClientsAdmin />} />
          <Route path="contacts" element={<ContactsAdmin />} />
          <Route path="subscribers" element={<SubscribersAdmin />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
