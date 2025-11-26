import { render, screen, fireEvent } from "@testing-library/react";
import Login from "../app/(auth)/login/page";
import axios from "axios";
import { useRouter } from "next/navigation";

jest.mock("axios");
jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

describe("Login", () => {
  it("renders the login form", () => {
    render(<Login />);
    expect(screen.getByText("Welcome Back")).toBeInTheDocument();
    expect(screen.getByText("Please log in to continue")).toBeInTheDocument();
  });

  it("displays validation errors", async () => {
    render(<Login />);
    fireEvent.submit(screen.getByRole("button", { name: /log in/i }));

    expect(await screen.findByText("Email is required")).toBeInTheDocument();
    expect(await screen.findByText("Password is required")).toBeInTheDocument();
  });

  it("submits the form with valid data", async () => {
    axios.post.mockResolvedValue({ data: {} });
    const push = jest.fn();
    useRouter.mockReturnValue({ push });

    render(<Login />);

    fireEvent.change(screen.getByPlaceholderText("Email"), {
      target: { value: "test@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("********"), {
      target: { value: "password" },
    });

    fireEvent.submit(screen.getByRole("button", { name: /log in/i }));

    expect(await screen.findByText("Submitting")).toBeInTheDocument();
    expect(axios.post).toHaveBeenCalledWith(
      "http://localhost:3000/auth/login",
      { email: "test@example.com", password: "password" },
      { withCredentials: true }
    );
  });
});