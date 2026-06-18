import { getAdsConfig } from "@/lib/admin/storage";

interface AdInjectorProps {
  position: "head" | "bodyTop" | "footer" | "belowHeader" | "beforeContent" | "sidebar" | "beforeFooter";
}

export default async function AdInjector({ position }: AdInjectorProps) {
  const ads = await getAdsConfig();

  if (position === "head") {
    if (ads.headScripts) {
      return <div dangerouslySetInnerHTML={{ __html: ads.headScripts }} />;
    }
    return null;
  }

  if (position === "bodyTop") {
    if (ads.bodyScripts) {
      return <div dangerouslySetInnerHTML={{ __html: ads.bodyScripts }} />;
    }
    return null;
  }

  if (position === "footer") {
    if (ads.footerScripts) {
      return <div dangerouslySetInnerHTML={{ __html: ads.footerScripts }} />;
    }
    return null;
  }

  if (position === "belowHeader" && ads.placements.belowHeader.enabled) {
    return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4"><div dangerouslySetInnerHTML={{ __html: ads.placements.belowHeader.code }} /></div>;
  }

  if (position === "beforeContent" && ads.placements.beforeContent.enabled) {
    return <div className="my-4"><div dangerouslySetInnerHTML={{ __html: ads.placements.beforeContent.code }} /></div>;
  }

  if (position === "sidebar" && ads.placements.sidebar.enabled) {
    return <div className="my-4"><div dangerouslySetInnerHTML={{ __html: ads.placements.sidebar.code }} /></div>;
  }

  if (position === "beforeFooter" && ads.placements.beforeFooter.enabled) {
    return <div className="my-4"><div dangerouslySetInnerHTML={{ __html: ads.placements.beforeFooter.code }} /></div>;
  }

  return null;
}
