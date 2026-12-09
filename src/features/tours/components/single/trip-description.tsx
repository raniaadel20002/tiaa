import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useTranslations } from "next-intl";

interface TripDescriptionProps {
  description: string;
}

export function TripDescription({ description }: TripDescriptionProps) {
  const t = useTranslations("TripsPage.single");
  if (!description) return null;

  return (
    <div className="mt-6 pt-2">
      <h2 className="font-heading mb-3 text-[20px] sm:text-[22px] font-bold text-[#075664]">
        {t("descriptionTitle")}
      </h2>

      <div className="prose prose-slate max-w-none text-[14px] sm:text-[15px] leading-[1.65] text-[#000000] prose-headings:font-bold prose-headings:text-[#075664] prose-p:mb-3 prose-li:my-1 prose-strong:text-[#075664]">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {description}
        </ReactMarkdown>
      </div>
    </div>
  );
}
