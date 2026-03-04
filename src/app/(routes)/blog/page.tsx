import PageTitle from "@/src/components/page-title";

interface BlogPageProps {
  searchParams: {
    page?: string;
  };
}

export default function BlogPage({ searchParams }: BlogPageProps) {
  return (
    <div className="flex min-h-screen w-full items-center  flex-col ">
      <PageTitle title="Blog" />
    </div>
  );
}
