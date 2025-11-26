import { render, screen } from "@testing-library/react";
import StepId from "@/app/(pages)/settings/createcourse/[stepId]/page";
import { useRouter } from "next/navigation";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
  redirect: jest.fn(),
}));

describe("StepId", () => {
  it("renders TopBar and BasicInformation for step 1", async () => {
    const params = { stepId: "1" };
    render(<StepId params={params} />);

    expect(screen.getByText("Basic Information")).toBeInTheDocument();
  });

  it("renders TopBar and AdvancedInformation for step 2", async () => {
    const params = { stepId: "2" };
    render(<StepId params={params} />);

    expect(screen.getByText("Advanced Information")).toBeInTheDocument();
  });

  it("renders TopBar and Curriculum for step 3", async () => {
    const params = { stepId: "3" };
    render(<StepId params={params} />);

    expect(screen.getByText("Curriculum")).toBeInTheDocument();
  });

  it("redirects to step 1 if stepId is less than 1", async () => {
    const params = { stepId: "0" };
    const { redirect } = require("next/navigation");
    render(<StepId params={params} />);

    expect(redirect).toHaveBeenCalledWith("/settings/createcourse/1");
  });

  it("redirects to step 1 if stepId is greater than 3", async () => {
    const params = { stepId: "4" };
    const { redirect } = require("next/navigation");
    render(<StepId params={params} />);

    expect(redirect).toHaveBeenCalledWith("/settings/createcourse/1");
  });
});
