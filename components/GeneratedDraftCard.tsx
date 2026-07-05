import { type LucideIcon } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";
import { DownloadButton } from "@/components/DownloadButton";

export function GeneratedDraftCard({
  title,
  description,
  icon: Icon,
  content,
  downloadFilename,
  mono = false,
}: {
  title: string;
  description?: string;
  icon: LucideIcon;
  content: string;
  downloadFilename?: string;
  mono?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-navy-800/10 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy-800/10 bg-parchment/60 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-md bg-navy-800 text-parchment">
            <Icon className="size-4" />
          </span>
          <div>
            <h3 className="font-serif text-base font-semibold leading-none text-navy-800">
              {title}
            </h3>
            {description && (
              <p className="mt-1 text-xs text-muted-foreground">{description}</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <CopyButton value={content} />
          {downloadFilename && (
            <DownloadButton filename={downloadFilename} content={content} />
          )}
        </div>
      </div>
      <div className="p-5">
        <div
          className={`thin-scroll max-h-[420px] overflow-y-auto rounded-lg bg-parchment/40 p-4 ${
            mono ? "font-mono text-[13px]" : ""
          }`}
        >
          <p className="draft-output">{content}</p>
        </div>
      </div>
    </div>
  );
}
