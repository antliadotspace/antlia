"use client";

import { Download } from "lucide-react";
import { toast } from "sonner";
import { Button, type ButtonProps } from "@/components/ui/button";
import { downloadTextFile } from "@/lib/utils";

interface DownloadButtonProps extends Omit<ButtonProps, "onClick"> {
  filename: string;
  content: string;
  label?: string;
}

export function DownloadButton({
  filename,
  content,
  label = "Download .txt",
  variant = "outline",
  size = "sm",
  ...props
}: DownloadButtonProps) {
  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={() => {
        downloadTextFile(filename, content);
        toast.success("Draft downloaded");
      }}
      {...props}
    >
      <Download />
      {label}
    </Button>
  );
}
