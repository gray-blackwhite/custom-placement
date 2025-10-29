export type CategoryProps = {
  title: string;
} & React.PropsWithChildren;

const Category = ({ title, children }: CategoryProps) => {
  return (
    <div className="space-y-4">
      <p className="uppercase text-sm text-accent font-semibold">{title}</p>
      {children}
    </div>
  );
};

export default Category;
