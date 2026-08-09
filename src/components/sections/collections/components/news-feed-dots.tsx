export default function NewsFeedDots({
  activeIndex,
  numberOfItems,
}: {
  activeIndex: number;
  numberOfItems: number;
}) {
  return (
    <div className="standard-padding mt-14 hidden w-full items-center justify-center gap-4 lg:flex">
      {Array.from({ length: numberOfItems || 0 }).map((_, index) => (
        <div
          key={index}
          data-active={index === activeIndex}
          className="size-4 rounded-full bg-[#898989]/33 transition duration-300 data-[active='true']:bg-primary"
        />
      ))}
    </div>
  );
}
