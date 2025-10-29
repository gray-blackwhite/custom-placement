import type React from "react";

export type OptionButtonProps = {
  isCurrent: boolean;
  onClick: () => void;
} & React.PropsWithChildren;

const OptionButton = ({ isCurrent, children, onClick }: OptionButtonProps) => {
  return (
    <button
      className={`btn ${isCurrent ? "btn-accent" : "btn-neutral"} w-24`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default OptionButton;
