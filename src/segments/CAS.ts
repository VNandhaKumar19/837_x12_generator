import { ClaimAdjustment } from "../models/request.model";
import { formatSegment } from "../utils/global";

/**
 * The function `generateCAS` writes the CAS segments of one adjustment group (loops 2320 and 2430).
 * One CAS holds at most 6 reason/amount/quantity sets, so a group with more sets gets another CAS with the same group code.
 * @param {ClaimAdjustment} adjustment - The group code and its reason codes and amounts.
 * @returns The CAS segments, each ending with '~'; an empty string when the group has no reason codes.
 */
export function generateCAS(adjustment: ClaimAdjustment): string {
    const details = adjustment?.adjustmentDetails ?? [];
    let segments = '';
    for (let i = 0; i < details.length; i += 6) {
        const elements: unknown[] = ['CAS', adjustment.adjustmentGroupCode];
        details.slice(i, i + 6).forEach(detail => elements.push(detail?.adjustmentReasonCode, detail?.adjustmentAmount, detail?.adjustmentQuantity ?? ''));
        segments += formatSegment(elements) + '~';
    }
    return segments;
}
