"use client";

import { BranchSelectorModal } from "@/components/modals/BranchSelectorModal";
import { DishDetailModal } from "@/components/modals/DishDetailModal";
import { SeatPicker3DModal } from "@/components/modals/SeatPicker3DModal";
import { WhatsAppSummaryDrawer } from "@/components/modals/WhatsAppSummaryDrawer";

/** Satu pintu untuk semua modal; state-nya di useTossStore.activeModal. */
export function ModalHost() {
  return (
    <>
      <BranchSelectorModal />
      <DishDetailModal />
      <SeatPicker3DModal />
      <WhatsAppSummaryDrawer />
    </>
  );
}
