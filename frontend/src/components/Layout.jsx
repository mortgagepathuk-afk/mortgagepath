import Header from "./Header";
import Footer from "./Footer";
import EducationalBanner from "./EducationalBanner";

const Layout = ({ children }) => (
  <div className="App min-h-screen flex flex-col">
    <EducationalBanner />
    <Header />
    <main className="flex-1">{children}</main>
    <Footer />
  </div>
);

export default Layout;
