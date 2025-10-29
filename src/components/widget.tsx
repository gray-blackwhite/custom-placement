export type WidgetProps = {
  id: string;
  imgUrl: string;
  isBroad?: boolean;
  isTall?: boolean;
  isSelected?: boolean;
  onClick?: () => void;
};

const Widget = (props: WidgetProps) => {
  const {
    id,
    imgUrl,
    isBroad: isLong = false,
    isTall = false,
    isSelected = false,
    onClick,
  } = props;

  return (
    <div
      id={id}
      onClick={() => onClick && onClick()}
      className={`rounded-lg shadow-md overflow-hidden relative cursor-pointer ${
        isSelected
          ? "outline-4 outline-secondary z-10"
          : "outline-none outline-transparent"
      } bg-slate-300 transition-colors`}
    >
      <div className="h-full rounded-lg flex flex-col p-2">
        <div
          className={`${isLong ? "w-40" : "w-24"} ${isTall ? "h-36" : "h-24"}`}
        >
          <img className="rounded-md h-full w-full inset-shadow" src={imgUrl} />
        </div>
      </div>
    </div>
  );
};

export default Widget;
