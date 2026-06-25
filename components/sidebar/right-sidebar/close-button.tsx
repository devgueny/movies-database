import { Button } from "@/components/ui/button";
import { useRightSidebarOpen } from "@/context/right-sidebar-open-context";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export function CloseButton() {
  const { setRightSidebarOpen } = useRightSidebarOpen();
  return (
    <Button
      onClick={() => setRightSidebarOpen(false)}
      size={"icon-sm"}
      variant="ghost"
      className="absolute top-4 right-5"
    >
      <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} />
    </Button>
  );
}
