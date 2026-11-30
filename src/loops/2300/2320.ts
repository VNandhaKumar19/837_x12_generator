import { OtherAddress, OtherSubscriberInformation } from "../../models/request.model";
import { generateCAS } from "../../segments/CAS";
import { formatSegment } from "../../utils/global";

/**
 * The function `generate2320` writes, for each payer that already adjudicated the claim, loop 2320 (other subscriber:
 * SBR, claim-level CAS, AMT*D, OI), loop 2330A (other subscriber name) and loop 2330B (other payer name), in 005010X223A2 order.
 * @param {OtherSubscriberInformation[]} otherSubscribers - The other payers, in the order they adjudicated the claim.
 * @returns The segments, each ending with '~'.
 */
export function generate2320(otherSubscribers: OtherSubscriberInformation[]): string {
    let segments = '';

    otherSubscribers.forEach((other) => {
        const name = other?.otherSubscriberName;
        const payer = other?.otherPayerName;

        segments += formatSegment(['SBR', other?.paymentResponsibilityLevelCode, other?.individualRelationshipCode || '18', other?.insuranceGroupOrPolicyNumber, other?.otherInsuredGroupName, '', '', '', '', other?.claimFilingIndicatorCode]) + '~';

        (other?.claimLevelAdjustments ?? []).forEach((adjustment) => {
            segments += generateCAS(adjustment);
        });

        // Payer prior payment; it is sent only on claims to the next payer, and 0 is a valid amount.
        if (other?.payerPaidAmount !== undefined && other?.payerPaidAmount !== null && `${other.payerPaidAmount}` !== '') {
            segments += formatSegment(['AMT', 'D', other.payerPaidAmount]) + '~';
        }

        segments += formatSegment(['OI', '', '', other?.benefitsAssignmentCertificationIndicator || 'Y', '', '', other?.releaseOfInformationCode || 'Y']) + '~';

        /* LOOP 2330A OTHER SUBSCRIBER NAME */
        segments += formatSegment(['NM1', 'IL', name?.otherInsuredQualifier || '1', name?.otherInsuredLastName, name?.otherInsuredFirstName, '', '', '', name?.otherInsuredIdentifierTypeCode || 'MI', name?.otherInsuredIdentifier]) + '~';
        segments += getAddressSegments(name?.otherInsuredAddress);

        /* LOOP 2330B OTHER PAYER NAME */
        segments += formatSegment(['NM1', 'PR', '2', payer?.otherPayerOrganizationName, '', '', '', '', payer?.otherPayerIdentifierTypeCode || 'PI', payer?.otherPayerIdentifier]) + '~';
        segments += getAddressSegments(payer?.otherPayerAddress);
        if (other?.otherPayerClaimControlNumber) {
            segments += formatSegment(['REF', 'F8', other.otherPayerClaimControlNumber]) + '~';
        }
    });

    return segments;
}

function getAddressSegments(address?: OtherAddress): string {
    let segments = '';
    if (address?.address1) {
        segments += formatSegment(['N3', address.address1]) + '~';
    }
    const postalCode = address?.postalCode || address?.zipcode;
    if (address?.city || address?.state || postalCode) {
        segments += formatSegment(['N4', address?.city, address?.state, postalCode]) + '~';
    }
    return segments;
}
