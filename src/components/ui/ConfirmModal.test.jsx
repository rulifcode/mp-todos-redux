import { render, screen, fireEvent } from "@testing-library/react";
import ConfirmModal from "./ConfirmModal";

// ==============================
// MOCK framer-motion (JEST)
// ==============================
jest.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }) => (
      <div {...props}>{children}</div>
    ),
  },
  AnimatePresence: ({ children }) => <>{children}</>,
}));

describe("ConfirmModal Component (Jest)", () => {
  it("does not render when isOpen is false", () => {
    render(
      <ConfirmModal
        isOpen={false}
        onClose={jest.fn()}
        onConfirm={jest.fn()}
        message="Test message"
      />
    );

    expect(
      screen.queryByText("Konfirmasi")
    ).not.toBeInTheDocument();
  });

  it("renders when isOpen is true", () => {
    render(
      <ConfirmModal
        isOpen={true}
        onClose={jest.fn()}
        onConfirm={jest.fn()}
        message="Yakin?"
      />
    );

    expect(
      screen.getByText("Konfirmasi")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Yakin?")
    ).toBeInTheDocument();
  });

  it("calls onConfirm when Hapus clicked", () => {
    const mockConfirm = jest.fn();

    render(
      <ConfirmModal
        isOpen={true}
        onClose={jest.fn()}
        onConfirm={mockConfirm}
        message="Yakin?"
      />
    );

    fireEvent.click(screen.getByText("Hapus"));

    expect(mockConfirm).toHaveBeenCalledTimes(1);
  });

  it("calls onClose when Batal clicked", () => {
    const mockClose = jest.fn();

    render(
      <ConfirmModal
        isOpen={true}
        onClose={mockClose}
        onConfirm={jest.fn()}
        message="Yakin?"
      />
    );

    fireEvent.click(screen.getByText("Batal"));

    expect(mockClose).toHaveBeenCalledTimes(1);
  });
}); 