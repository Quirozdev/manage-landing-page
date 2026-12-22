interface Props {
  id: string;
  title: string;
  description: string;
}
export default function ProductFeature({ id, title, description }: Props) {
  return (
    <div className="-mr-6 flex flex-col gap-y-2 md:-mr-12 xl:mr-0">
      <div className="flex items-center gap-x-4 rounded-l-[40px] bg-orange-50 md:gap-x-8 xl:gap-x-6 xl:bg-transparent">
        <div className="rounded-[40px] bg-orange-400 px-6 py-2">
          <p className="text-preset-4-bold text-white">{id}</p>
        </div>
        <h3 className="text-preset-4-bold text-blue-950">{title}</h3>
      </div>
      <p className="text-preset-5-regular md:text-preset-4-regular text-blue-950 opacity-50">
        {description}
      </p>
    </div>
  );
}
