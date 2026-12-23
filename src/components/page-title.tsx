export default function PageTitle({ title }: { title: string }) {
  return (
    <h1 className="w-full border-b border-neutral-800 dark:border-neutral-700 flex items-center justify-center text-center py-10  font-oswald font-bold uppercase text-7xl sm:text-8xl ">
      {title}
    </h1>
  );
}
