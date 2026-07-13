import PageHead from "../src/components/Helpers/PageHead";
import Home from "./../src/components/Home/index";

export default function HomePage({ data }) {
  if (!data) return <div className="text-center py-10">Error loading store data. Please try again later.</div>;
  const { seoSetting } = data;
  return (
    <>
      <PageHead
        title={`${seoSetting.seo_title}`}
        metaDes={seoSetting.seo_description}
      />
      <Home homepageData={data} />
    </>
  );
}
export async function getServerSideProps() {
  // Fetch data from external API
  try {
    let baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "";
    if (baseUrl.endsWith("/")) {
      baseUrl = baseUrl.slice(0, -1);
    }
    const res = await fetch(`${baseUrl}/api/`);
    
    if (!res.ok) {
      console.error("API Error Response:", res.status);
      return { props: { data: null } };
    }
    
    const data = await res.json();
    return { props: { data } };
  } catch (err) {
    console.error("Failed to fetch API:", err);
    return { props: { data: null } };
  }
}
