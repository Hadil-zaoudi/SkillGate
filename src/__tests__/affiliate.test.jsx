import { render, screen, fireEvent } from "@testing-library/react";
import AffiliateCourses from "./page";
import FilterBar from "@/app/components/affiliatecourse/ui/FilterBar";
import CourseGrid from "@/app/components/affiliatecourse/CourseGrid";

// Mock the child components
jest.mock("@/app/components/affiliatecourse/ui/FilterBar", () => jest.fn(() => <div>FilterBar</div>));
jest.mock("@/app/components/affiliatecourse/CourseGrid", () => jest.fn(() => <div>CourseGrid</div>));

describe("AffiliateCourses", () => {
  it("renders FilterBar and CourseGrid components", () => {
    render(<AffiliateCourses />);

    // Check if FilterBar is rendered
    expect(screen.getByText("FilterBar")).toBeInTheDocument();

    // Check if CourseGrid is rendered
    expect(screen.getByText("CourseGrid")).toBeInTheDocument();
  });

  it("updates selected state when FilterBar changes", () => {
    render(<AffiliateCourses />);

    // Mock the setSelected function
    const setSelected = jest.fn();
    FilterBar.mockImplementation(({ selected, setSelected }) => (
      <button onClick={() => setSelected("New Selection")}>Change Selection</button>
    ));

    // Click the button to change the selection
    fireEvent.click(screen.getByText("Change Selection"));

    // Check if setSelected was called with the new selection
    expect(setSelected).toHaveBeenCalledWith("New Selection");
  });
});