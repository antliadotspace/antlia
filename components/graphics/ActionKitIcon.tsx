import {
  ListChecks,
  Search,
  FolderOpen,
  UserCheck,
  Archive,
  Landmark,
  FileText,
  FileSignature,
  Stamp,
  BadgeCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

type IconType = "clean-voter-rolls" | "election-transparency" | "public-records" | "proof-of-citizenship" | "inactive-voters" | "county-accountability" | string;

export function ActionKitIcon({
  type,
  className,
}: {
  type: IconType;
  className?: string;
}) {
  // Base container for the icon composition
  const Container = ({ children }: { children: React.ReactNode }) => (
    <div className={cn("relative flex size-full items-center justify-center", className)}>
      {children}
    </div>
  );

  switch (type) {
    case "clean-voter-rolls":
      return (
        <Container>
          <FileText className="absolute -left-1 top-1 size-5 text-navy-800/40" strokeWidth={1.5} />
          <ListChecks className="absolute right-0 top-1 size-5 text-navy-800" strokeWidth={2} />
          <div className="absolute -bottom-1 -right-1 size-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
        </Container>
      );
    case "election-transparency":
      return (
        <Container>
          <FileSignature className="absolute left-0 top-0 size-5 text-navy-800/50" strokeWidth={1.5} />
          <Search className="absolute bottom-0 right-0 size-5 text-constitution-700" strokeWidth={2} />
        </Container>
      );
    case "public-records-requests":
      return (
        <Container>
          <FolderOpen className="absolute left-0 top-0 size-5 text-navy-800" strokeWidth={1.5} />
          <Stamp className="absolute bottom-0 right-0 size-4 text-constitution-700" strokeWidth={2} />
        </Container>
      );
    case "proof-of-citizenship":
      return (
        <Container>
          <div className="absolute left-0 top-1 h-4 w-5.5 rounded border-2 border-navy-800 bg-white" />
          <div className="absolute left-1 top-2 size-1.5 rounded-full bg-navy-800/40" />
          <div className="absolute right-1 top-2 h-0.5 w-1.5 rounded-full bg-navy-800/40" />
          <BadgeCheck className="absolute -bottom-1 -right-1 size-5 text-gold-light" strokeWidth={2} fill="white" />
        </Container>
      );
    case "inactive-voter-records":
      return (
        <Container>
          <Archive className="absolute left-0 top-0 size-5 text-navy-800" strokeWidth={1.5} />
          <div className="absolute -bottom-1 -right-1 flex h-4 w-3.5 flex-col gap-0.5 rounded border border-navy-800/20 bg-white p-0.5 shadow-sm">
            <div className="h-0.5 w-full bg-navy-800/40" />
            <div className="h-0.5 w-3/4 bg-navy-800/40" />
            <div className="h-0.5 w-full bg-navy-800/40" />
          </div>
        </Container>
      );
    case "county-accountability":
      return (
        <Container>
          <Landmark className="absolute left-0 top-0 size-5 text-navy-800" strokeWidth={1.5} />
          <div className="absolute -bottom-1 -right-1 flex size-3 items-center justify-center rounded-full bg-constitution-700 ring-2 ring-white">
            <div className="size-1 rounded-full bg-white" />
          </div>
        </Container>
      );
    default:
      // Fallback generic document icon
      return (
        <Container>
          <FileText className="size-5 text-navy-800" strokeWidth={1.5} />
        </Container>
      );
  }
}
