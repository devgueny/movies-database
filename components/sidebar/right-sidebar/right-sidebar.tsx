"use client";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Textarea } from "@/components/ui/textarea";
import { useRightSidebarOpen } from "@/context/right-sidebar-open-context";
import { useIsMobile } from "@/hooks/use-mobile";
import { AnimatePresence, motion } from "motion/react";

export function RightSidebar() {
  const { rightSidebarOpen, setRightSidebarOpen, content } =
    useRightSidebarOpen();
  const isDesktop = !useIsMobile();

  if (isDesktop) {
    return (
      <AnimatePresence initial={false}>
        {rightSidebarOpen && (
          <motion.div
            key="right-sidebar"
            className="h-[100% - 2rem]"
            initial={{ width: 0, opacity: 0, marginLeft: 0, marginRight: 0 }}
            animate={{
              width: "24rem",
              opacity: 1,
              marginLeft: "0.25rem",
              marginRight: "0.5rem",
              marginTop: "0.5rem",
              marginBottom: "0.5rem",
            }}
            exit={{ width: 0, opacity: 0, marginLeft: 0, marginRight: 0 }}
          >
            <motion.div
              className="bg-background relative flex h-full w-96! flex-1 flex-col overflow-scroll rounded-xl p-5 shadow-sm"
              initial={{ x: 150 }}
              animate={{ x: 0 }}
              exit={{ x: 150 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              {content}
              {/* <Card className="h-full w-full">
                <CardHeader className="text-left">
                  <CardTitle className="text-2xl">Note</CardTitle>
                  <CardDescription>
                    Add a note under the clock that syncs between all open tabs.
                  </CardDescription>
                </CardHeader>

                <CardContent className="grid h-full gap-4">
                  <Textarea
                    placeholder="Write a note..."
                    value={"hi"}
                    className="max-h-32 w-full resize-none"
                  />
                </CardContent>

                <CardFooter>
                </CardFooter>
              </Card> */}
              <Button
                onClick={() => setRightSidebarOpen(false)}
                className="w-full"
              >
                Close
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }
  return (
    <Drawer open={rightSidebarOpen} onOpenChange={setRightSidebarOpen}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Note</DrawerTitle>
          <DrawerDescription>
            Add a note under the clock that syncs between all open tabs.
          </DrawerDescription>
        </DrawerHeader>
        <div className="p-4 pb-0">
          <Textarea
            placeholder="Write a note..."
            className="max-h-32 resize-none"
          />
        </div>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button>Close</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
