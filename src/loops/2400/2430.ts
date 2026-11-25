import { LineAdjudicationInformation } from "../../models/request.model";
import { generateCAS } from "../../segments/CAS";
import { formatSegment } from "../../utils/global";

const SVD_PROCEDURE_QUALIFIERS = ['ER', 'HC', 'HP', 'IV', 'WK'];

/**
 * The function `generate2430` writes loop 2430 (line adjudication by another payer) for one service line:
 * SVD, then a CAS per adjustment group, then DTP*573, once per other payer.
 * @param {LineAdjudicationInformation} lineAdjudicationInfo - One entry per payer that already adjudicated this line.
 * @param lineRevenueCode - The line's own revenue code (SV201), used for SVD04 when the entry has none.
 * @returns The loop 2430 segments, each ending with '~'.
 */
export function generate2430(lineAdjudicationInfo: LineAdjudicationInformation, lineRevenueCode?: unknown): string {
    let segments = '';

    lineAdjudicationInfo.forEach((item) => {
        const modifiers = item?.procedureModifier ?? [];
        // SVD03 allows HC/ER/HP/IV/WK only; a line the payer adjudicated by another code type (NU revenue code, N4 drug code) is reported in SVD04 alone.
        const procedure = item?.procedureCode && SVD_PROCEDURE_QUALIFIERS.includes(item?.serviceIdQualifier || 'HC')
            ? formatSegment([item?.serviceIdQualifier || 'HC', item.procedureCode, modifiers[0], modifiers[1], modifiers[2], modifiers[3]], ':')
            : '';
        segments += formatSegment(['SVD', item?.otherPayerPrimaryIdentifier, item?.serviceLinePaidAmount ?? '0', procedure, item?.serviceLineRevenueCode || lineRevenueCode, item?.paidServiceUnitCount]) + '~';

        (item?.claimAdjustmentInformation ?? []).forEach((adjustment) => {
            segments += generateCAS(adjustment);
        });

        if (item?.adjudicationOrPaymentDate) {
            segments += formatSegment(['DTP', '573', 'D8', item.adjudicationOrPaymentDate]) + '~';
        }
    });

    return segments;
}
