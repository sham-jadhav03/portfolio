import Layout from "./Layout";
import Home from "../pages/Home";
import Works from "../pages/Works";
import Experience from "../pages/Experience";
import ToolKit from "../pages/ToolKit";
import About from "../pages/About";
import Contact from "../pages/Contact";

export default function App() {
  return (
    <Layout>
      <Home />
      <Works />
      <Experience />
      <ToolKit />
      <About />
      <Contact />
    </Layout>
  );
}
