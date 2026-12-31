import { STATE_TONE, type BillState } from "@/lib/fees";

export const FEE_VI: Record<BillState, string> = { paid: "Đã đóng", partial: "Đóng một phần", overdue: "Quá hạn", due: "Chưa đóng", waived: "Đã miễn" };
export const TONE = STATE_TONE;
