import { render, screen } from "@testing-library/react";
import Home from "@/app/(pages)/(landing)/page"; 
import Footer from "@/app/components/Landing/Footer"; 
import TitleComponent from "@/app/components/Landing/TitleComponent"; 
import Stats from "@/app/components/Landing/Stats"; 
import KnowloDef from "@/app/components/Landing/KnowloDef"; 
import "@testing-library/jest-dom";

describe("Home Page", () => {
  it("renders Navbar component", () => {
    render(<Home />);
    const navbar = screen.getByRole("navigation");
    expect(navbar).toBeInTheDocument();
  });

  it("renders TitleComponent component", () => {
    render(< TitleComponent/>);
    const titleComponent = screen.getByText("KNOWLO");
    expect(titleComponent).toBeInTheDocument();
  });



  it("renders Stats component", () => {
    render(<Stats />);
    const stats = screen.getByText("Our Success");
    expect(stats).toBeInTheDocument();
  });

  it("renders KnowloDef component", () => {
    render(<KnowloDef />);
    const knowloDef = screen.getByText("KNOWLO");
    expect(knowloDef).toBeInTheDocument();
  });

  
  it("renders Footer component", () => {
    render(<Footer />);
    const footer = screen.getByRole("contentinfo");
    expect(footer).toBeInTheDocument();
  });
});
