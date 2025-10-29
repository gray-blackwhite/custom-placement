export type PanelProps = React.HtmlHTMLAttributes<HTMLDivElement>;

const Panel = ({ children, ...rest }: PanelProps) => {
  return (
    <div className="card card-sm bg-base-200 border border-base-100" {...rest}>
      <div className="card-body">{children}</div>
    </div>
  );
};

export default Panel;
