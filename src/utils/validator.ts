import { ClaimAdjustment, LineAdjudication, OtherAddress, OtherPayerName, OtherSubscriberInformation, OtherSubscriberName } from "../models/request.model";
import { AdmittingDiagnosis, Attachment, ClaimAdjustmentInformation, ClaimCodeInformation, ClaimDateInformation, ClaimPricingInformation, ClaimSupplementalInformation, InstitutionalService, LineAdjudicationInformation, PrincipalDiagnosis, PrincipalProcedureInformation, ReportInformation, ServiceFacilityLocation, ServiceLine, ServiceLines, Address, ClaimInformation, ContactInformation, Dependent, OperatingPhysician, Provider, Providers, Receiver, RequestBody, Submitter, Subscriber, DiagnosisRelatedGroupInformation, OtherDiagnosisInformation, ExternalCauseOfInjury, PatientReasonForVisit, OccurrenceSpanInformation, ConditionCode, OccurrenceInformation, ValueInformation, ConditionCodeList, OccurrenceInformationList, ValueInformationList, OccurrenceSpanInformations, PatientReasonForVisits, ExternalCauseOfInjuries } from "../models/request.model";
import { isOptional, isString, isAny, isNumberString, isEmail, isArray, isRawDateString, isRawHourString, isNumber } from './validators.util';

// Validation function for RequestBody
/**
 * The function `validateRequestBody` in TypeScript validates the structure and content of a request
 * body object.
 * @param {any} body - The `validateRequestBody` function is a TypeScript function that takes an object
 * `body` as a parameter and checks if it conforms to the `RequestBody` type. The function performs
 * various validation checks on different properties of the `body` object using helper functions like
 * `isOptional`, `isString`, `
 * @returns The `validateRequestBody` function is returning a boolean value indicating whether the
 * `body` parameter passed to the function matches the structure defined by the `RequestBody` type. The
 * function checks various properties of the `body` object against specific validation functions and
 * conditions, and returns `true` if all validations pass, indicating that the `body` object is
 * considered a valid `RequestBody`.
 */
export function validateRequestBody(body: any): body is RequestBody {
    return (
        isOptional(isString)(body.tradingPartnerName) &&
        isString(body.controlNumber) &&
        isString(body.tradingPartnerServiceId) &&
        validateSubmitter(body.submitter) &&
        validateReceiver(body.receiver) &&
        validateSubscriber(body.subscriber) &&
        isOptional(validateDependent)(body.dependent) &&
        validateProviders(body.providers) &&
        isOptional(validateOperatingPhysician)(body.operatingPhysician) &&
        validateClaimInformation(body.claimInformation) &&
        isOptional(validateAddress)(body.payerAddress) &&
        isOptional(isAny)(body.supervising_same_as_rendering)
    );
}

function validateSubmitter(submitter: any): submitter is Submitter {
    return (
        isString(submitter.organizationName) &&
        isString(submitter.npi) &&
        isOptional(isString)(submitter.taxId) &&
        validateContactInformation(submitter.contactInformation)
    );
}

function validateContactInformation(info: any): info is ContactInformation {
    return (
        isString(info.name) &&
        isOptional(isNumberString)(info.phoneNumber) &&
        isOptional(isEmail)(info.email) &&
        isOptional(isNumberString)(info.faxNumber)
    );
}

function validateReceiver(receiver: any): receiver is Receiver {
    return (
        isString(receiver.organizationName) &&
        isString(receiver.payerId) &&
        isOptional(isString)(receiver.taxId) &&
        // Filled by the sender from its clearing-house settings, so a missing or numeric id must not block the claim.
        (receiver.receiverId == null || isString(receiver.receiverId) || isNumber(receiver.receiverId))
    );
}

function validateSubscriber(subscriber: any): subscriber is Subscriber {
    return (
        isOptional(isString)(subscriber.groupNumber) &&
        isString(subscriber.memberId) &&
        isString(subscriber.paymentResponsibilityLevelCode) &&
        isString(subscriber.firstName) &&
        isString(subscriber.lastName) &&
        isString(subscriber.gender) &&
        isString(subscriber.dateOfBirth) &&
        validateAddress(subscriber.address) &&
        isOptional(isString)(subscriber.policyNumber)
    );
}

function validateDependent(dependent: any): dependent is Dependent {
    return (
        isOptional(validateAddress)(dependent.address) &&
        isString(dependent.gender) &&
        isString(dependent.relationshipToSubscriberCode) &&
        isString(dependent.firstName) &&
        isString(dependent.lastName) &&
        isString(dependent.dateOfBirth)
    );
}

function validateProviders(providers: any): providers is Providers {
    return isArray(providers, validateProvider);
}

function validateProvider(provider: any): provider is Provider {
    return (
        isOptional(isString)(provider.ssn) &&
        isString(provider.providerType) &&
        isOptional(isString)(provider.npi) &&
        isOptional(isString)(provider.employerId) &&
        isOptional(isString)(provider.organizationName) &&
        isOptional(validateAddress)(provider.address) &&
        isOptional(isString)(provider.firstName) &&
        isOptional(isString)(provider.lastName) &&
        isOptional(isString)(provider.taxonomyCode) &&
        isOptional(isString)(provider.stateLicenseNumber) &&
        isOptional(validateContactInformation)(provider.contactInformation)
    );
}

function validateOperatingPhysician(physician: any): physician is OperatingPhysician {
    return (
        isString(physician.organizationName) &&
        isString(physician.lastName) &&
        isString(physician.firstName) &&
        isString(physician.npi)
    );
}

function validateClaimInformation(claimInfo: any): claimInfo is ClaimInformation {
    return (
        isOptional(validateOtherDiagnosisInformationList)(claimInfo.otherDiagnosisInformationList) &&
        isString(claimInfo.claimFilingCode) &&
        isString(claimInfo.patientControlNumber) &&
        (isNumberString(claimInfo.claimChargeAmount) || isNumber(claimInfo.claimChargeAmount)) &&
        isNumberString(claimInfo.placeOfServiceCode) &&
        isString(claimInfo.claimFrequencyCode) &&
        isOptional(isString)(claimInfo.signatureIndicator) &&
        isString(claimInfo.planParticipationCode) &&
        isString(claimInfo.releaseInformationCode) &&
        isString(claimInfo.benefitsAssignmentCertificationIndicator) &&
        isOptional(isString)(claimInfo.billingNote) &&
        validateClaimDateInformation(claimInfo.claimDateInformation) &&
        validateClaimCodeInformation(claimInfo.claimCodeInformation) &&
        isOptional(validateClaimSupplementalInformation)(claimInfo.claimSupplementalInformation) &&
        isOptional(validatePrincipalProcedureInformation)(claimInfo.principalProcedureInformation) &&
        isOptional(validateClaimPricingInformation)(claimInfo.claimPricingInformation) &&
        validateServiceFacilityLocation(claimInfo.serviceFacilityLocation) &&
        validateServiceLines(claimInfo.serviceLines) &&
        validatePrincipalDiagnosis(claimInfo.principalDiagnosis) &&
        validateAdmittingDiagnosis(claimInfo.admittingDiagnosis) &&
        isOptional(validateConditionCodes)(claimInfo.conditionCodes) &&
        isOptional(validateOccurenceCodes)(claimInfo.occurrenceInformationList) &&
        isOptional(validateValueCodes)(claimInfo.valueInformationList) &&
        isOptional(validateOccurenceSpanCodes)(claimInfo.occurrenceSpanInformations) &&
        isOptional(validatePatientReasonCodes)(claimInfo.patientReasonForVisits) &&
        isOptional(validateInjuryCodes)(claimInfo.externalCauseOfInjuries) &&
        validateDiagnosisRelatedGroupInformation(claimInfo.diagnosisRelatedGroupInformation) &&
        isOptional(validateOtherSubscriberInformationList)(claimInfo.otherSubscriberInformation)
    );
}

const isAmount = (value: any): value is string | number => isNumberString(value) || isNumber(value);

// Adjustment amounts can be negative (reversals).
const isSignedAmount = (value: any): value is string | number => (isNumber(value) && Number.isFinite(value)) || (isString(value) && /^-?\d+(\.\d+)?$/.test(value));

function validateOtherSubscriberInformationList(otherSubscribers: any): otherSubscribers is OtherSubscriberInformation[] {
    return isArray(otherSubscribers, validateOtherSubscriberInformation);
}

function validateOtherSubscriberInformation(other: any): other is OtherSubscriberInformation {
    return (
        !!other &&
        isString(other.paymentResponsibilityLevelCode) &&
        isOptional(isString)(other.individualRelationshipCode) &&
        isOptional(isString)(other.insuranceGroupOrPolicyNumber) &&
        isOptional(isString)(other.otherInsuredGroupName) &&
        isString(other.claimFilingIndicatorCode) &&
        isOptional(validateClaimAdjustmentInformation)(other.claimLevelAdjustments) &&
        isOptional(isAmount)(other.payerPaidAmount) &&
        isOptional(isString)(other.benefitsAssignmentCertificationIndicator) &&
        isOptional(isString)(other.releaseOfInformationCode) &&
        validateOtherSubscriberName(other.otherSubscriberName) &&
        validateOtherPayerName(other.otherPayerName) &&
        isOptional(isString)(other.otherPayerClaimControlNumber)
    );
}

function validateOtherSubscriberName(name: any): name is OtherSubscriberName {
    return (
        !!name &&
        isOptional(isString)(name.otherInsuredQualifier) &&
        isString(name.otherInsuredLastName) &&
        isOptional(isString)(name.otherInsuredFirstName) &&
        isOptional(isString)(name.otherInsuredIdentifierTypeCode) &&
        isString(name.otherInsuredIdentifier) &&
        isOptional(validateOtherAddress)(name.otherInsuredAddress)
    );
}

function validateOtherPayerName(payer: any): payer is OtherPayerName {
    return (
        !!payer &&
        isString(payer.otherPayerOrganizationName) &&
        isOptional(isString)(payer.otherPayerIdentifierTypeCode) &&
        isString(payer.otherPayerIdentifier) &&
        isOptional(validateOtherAddress)(payer.otherPayerAddress)
    );
}

function validateOtherAddress(address: any): address is OtherAddress {
    return (
        !!address &&
        isOptional(isString)(address.address1) &&
        isOptional(isString)(address.city) &&
        isOptional(isString)(address.state) &&
        isOptional(isString)(address.postalCode) &&
        isOptional(isString)(address.zipcode)
    );
}

function validateOtherDiagnosisInformationList(otherDiagnosisInformationList: any): otherDiagnosisInformationList is Array<any> {
    // The guide allows two HI*ABF segments of 12 codes; more is rejected rather than cut off.
    return (isArray(otherDiagnosisInformationList, validateOtherDiagnosisInformation) && otherDiagnosisInformationList.length <= 24)
}

function validateOtherDiagnosisInformation(otherDiagnosisInformation: any): otherDiagnosisInformation is OtherDiagnosisInformation {
    return (
        isString(otherDiagnosisInformation.qualifierCode) &&
        isString(otherDiagnosisInformation.otherDiagnosisCode)
    ); 
}

function validateConditionCodes(conditionCodes: any): conditionCodes is ConditionCodeList{
    return (isArray(conditionCodes, validateConditionCode))
}

function validateConditionCode(ConditionCode: any): ConditionCode is ConditionCode {
    return (
        isString(ConditionCode.conditionCode) 
    ); 
}

function validateOccurenceCodes(occurenceCode: any): occurenceCode is OccurrenceInformationList {
    return (isArray(occurenceCode, validateOccurenceCode))
}

function validateOccurenceCode(OccurrenceInformation: any): OccurrenceInformation is OccurrenceInformation {
    return (
        isString(OccurrenceInformation.occurrenceSpanCode) &&
        isString(OccurrenceInformation.occurrenceSpanCodeDate)
    ); 
}

function validateValueCodes(valueCode: any): valueCode is ValueInformationList {
    return (isArray(valueCode, validateValueCode))
}

function validateValueCode(ValueInformation: any): ValueInformation is ValueInformation {
    return (
        isString(ValueInformation.valueCode) &&
        isString(ValueInformation.valueCodeAmount)
    ); 
}

function validateOccurenceSpanCodes(occurenceSpanCode: any): occurenceSpanCode is OccurrenceSpanInformations {
    return (isArray(occurenceSpanCode, validateOccurenceSpanCode))
}

function validateOccurenceSpanCode(OccurrenceSpanInformation: any): OccurrenceSpanInformation is OccurrenceSpanInformation {
    return (
        isString(OccurrenceSpanInformation.occurrenceSpanCode) &&
        isString(OccurrenceSpanInformation.occurrenceSpanCodeStartDate) && 
        isString(OccurrenceSpanInformation.occurrenceSpanCodeEndDate)
    ); 
}

function validatePatientReasonCodes(patientCode: any): patientCode is PatientReasonForVisits {
    return (isArray(patientCode, validatePatientReasonCode))
}

function validatePatientReasonCode(PatientReasonForVisit: any): PatientReasonForVisit is PatientReasonForVisit {
    return (
        isString(PatientReasonForVisit.qualifierCode) &&
        isString(PatientReasonForVisit.patientReasonForVisitCode)
    ); 
}

function validateInjuryCodes(injuryCode: any): injuryCode is ExternalCauseOfInjuries {
    return (isArray(injuryCode, validateInjuryCode))
}

function validateInjuryCode(ExternalCauseOfInjury: any): ExternalCauseOfInjury is ExternalCauseOfInjury {
    return (
        isString(ExternalCauseOfInjury.qualifierCode) &&
        isString(ExternalCauseOfInjury.externalCauseOfInjury)
    ); 
}

function validateClaimDateInformation(claimDateInformation: any): claimDateInformation is ClaimDateInformation {
    return (
        isRawDateString(claimDateInformation.statementBeginDate) &&
        isRawDateString(claimDateInformation.statementEndDate) &&
        isNumberString(claimDateInformation.dischargeHour) &&
        isNumberString(claimDateInformation.admissionDateAndHour)
    );
}

function validateClaimCodeInformation(claimCodeInformation: any): claimCodeInformation is ClaimCodeInformation {
    return (
        isString(claimCodeInformation.admissionTypeCode) &&
        isString(claimCodeInformation.patientStatusCode) &&
        isString(claimCodeInformation.admissionSourceCode)
    )
}

function validateClaimSupplementalInformation(claimSupplementalInformation: any): claimSupplementalInformation is ClaimSupplementalInformation {
    // Each part is sent only when the claim has it (rebill number, prior auth, attachment).
    return (
        isOptional(isString)(claimSupplementalInformation.claimControlNumber) &&
        isOptional(isString)(claimSupplementalInformation.priorAuthorizationNumber) &&
        isOptional(isString)(claimSupplementalInformation.autoAccidentState) &&
        isOptional(validateReportInformation)(claimSupplementalInformation.reportInformation)
    )
}

function validatePrincipalProcedureInformation(principalProcedureInformation: any): principalProcedureInformation is PrincipalProcedureInformation {
    return (
        isString(principalProcedureInformation.principalProcedureCode) &&
        isString(principalProcedureInformation.principalProcedureDateTime) 
    );
}

function validateClaimPricingInformation(claimPricingInformation: any): claimPricingInformation is ClaimPricingInformation {
    return (
        isString(claimPricingInformation.pricingMethodologyCode)
    );
}

function validateServiceFacilityLocation(serviceFacilityLocation: any): serviceFacilityLocation is ServiceFacilityLocation {
    return (
        validateAddress(serviceFacilityLocation.address) &&
        isString(serviceFacilityLocation.organizationName)
    );
}

function validateServiceLines(serviceLines: any): serviceLines is ServiceLines {
    return (
        isArray(serviceLines, validateServiceLine)
    );
}

function validatePrincipalDiagnosis(principalDiagnosis: any): principalDiagnosis is PrincipalDiagnosis {
    return (
        isString(principalDiagnosis.qualifierCode) &&
        isString(principalDiagnosis.principalDiagnosisCode) &&
        isOptional(isString)(principalDiagnosis.presentOnAdmissionIndicator)
    );
}

function validateAdmittingDiagnosis(admittingDiagnosis: any): admittingDiagnosis is AdmittingDiagnosis {
    return (
        isString(admittingDiagnosis.qualifierCode) &&
        isOptional(isString)(admittingDiagnosis.admittingDiagnosisCode)
    )
}

function validateDiagnosisRelatedGroupInformation(diagnosisRelatedGroupInformation: any): diagnosisRelatedGroupInformation is DiagnosisRelatedGroupInformation {
    return (
        isNumberString(diagnosisRelatedGroupInformation?.drugRelatedGroupCode)
    )
}

function validateServiceLine(serviceLine: any): serviceLine is ServiceLine {
    return (
        isOptional(validateServiceLineReferenceInformation)(serviceLine.serviceLineReferenceInformation) &&
        isOptional(validateServiceLineSupplementalInformationArray)(serviceLine.serviceLineSupplementalInformation) &&
        isRawDateString(serviceLine.serviceDate) &&
        isOptional(isRawDateString)(serviceLine.serviceDateEnd) &&
        isOptional(validateProcedureModifiers)(serviceLine.procedureModifiers) &&
        isOptional(isNumberString)(serviceLine.assignedNumber) &&
        validateInstitutionalService(serviceLine.institutionalService) &&
        isOptional(validateLineAdjudicationInformationList)(serviceLine.lineAdjudicationInformation)
    );
}

function validateServiceLineSupplementalInformationArray(serviceLineSupplementalInformation: any): serviceLineSupplementalInformation is Array<Attachment> {
    return (
        isArray(serviceLineSupplementalInformation, validateServiceLineSupplementalInformation)
    )
}

function validateServiceLineReferenceInformation(serviceLineReferenceInformation: any): serviceLineReferenceInformation is { priorAuthorization: { priorAuthorizationOrReferralNumber: string }[] } {
    return (
        validatePriorAuthorization(serviceLineReferenceInformation.priorAuthorization)
    )
}

function validatePriorAuthorization(priorAuthorization: any): priorAuthorization is { priorAuthorizationOrReferralNumber: string }[] {
    return (
        isArray(priorAuthorization.priorAuthorizationOrReferralNumber, isString)
    )
}

function validateServiceLineSupplementalInformation(serviceLineSupplementalInformation: any): serviceLineSupplementalInformation is Attachment {
    return (
        isString(serviceLineSupplementalInformation.attachmentReportTypeCode) &&
        isString(serviceLineSupplementalInformation.attachmentTransmissionCode) &&
        isString(serviceLineSupplementalInformation.attachmentControlNumber)
    );
}

function validateInstitutionalService(institutionalService: any): institutionalService is InstitutionalService {
    return (
        isOptional(isString)(institutionalService.procedureIdentifier) &&
        isOptional(isString)(institutionalService.procedureCode) &&
        isOptional(validateProcedureModifiers)(institutionalService.procedureModifiers) &&
        isNumberString(institutionalService.serviceLineRevenueCode) &&
        (isNumberString(institutionalService.lineItemChargeAmount) || isNumber(institutionalService.lineItemChargeAmount)) &&
        isString(institutionalService.measurementUnit) &&
        (isNumberString(institutionalService.serviceUnitCount) || isNumber(institutionalService.serviceUnitCount)) &&
        isOptional(validateCompositeDiagnosisCodePointers)(institutionalService.compositeDiagnosisCodePointers)
    )
}

function validateProcedureModifiers(value: any): value is string[] {
    return (
        isArray(value, isString)
    )
};

function validateCompositeDiagnosisCodePointers(compositeDiagnosisCodePointers: any): compositeDiagnosisCodePointers is {
    diagnosisCodePointers: string[]
} {
    return (
        validateDiagnosisCodePointers(compositeDiagnosisCodePointers.diagnosisCodePointers)
    )
}

function validateDiagnosisCodePointers(diagnosisCodePointers: any): diagnosisCodePointers is string[] {
    return (
        isArray(diagnosisCodePointers, isString)
    )
}

// The generator writes one loop 2430 per entry, so the line carries a list (it was checked as a single object before).
function validateLineAdjudicationInformationList(lineAdjudicationInformation: any): lineAdjudicationInformation is LineAdjudicationInformation {
    return isArray(lineAdjudicationInformation, validateLineAdjudicationInformation);
}

function validateLineAdjudicationInformation(lineAdjudication: any): lineAdjudication is LineAdjudication {
    return (
        !!lineAdjudication &&
        isString(lineAdjudication.otherPayerPrimaryIdentifier) &&
        isAmount(lineAdjudication.serviceLinePaidAmount) &&
        isOptional(isString)(lineAdjudication.serviceIdQualifier) &&
        isOptional(isString)(lineAdjudication.procedureCode) &&
        isOptional(validateProcedureModifiers)(lineAdjudication.procedureModifier) &&
        isOptional(isString)(lineAdjudication.serviceLineRevenueCode) &&
        isAmount(lineAdjudication.paidServiceUnitCount) &&
        isOptional(validateClaimAdjustmentInformation)(lineAdjudication.claimAdjustmentInformation) &&
        isOptional(isString)(lineAdjudication.adjudicationOrPaymentDate)
    );
}

function validateClaimAdjustmentInformation(claimAdjustmentInformation: any): claimAdjustmentInformation is ClaimAdjustmentInformation {
    return isArray(claimAdjustmentInformation, validateClaimAdjustment);
}

function validateClaimAdjustment(adjustment: any): adjustment is ClaimAdjustment {
    return (
        !!adjustment &&
        isString(adjustment.adjustmentGroupCode) &&
        isArray(adjustment.adjustmentDetails, validateAdjustmentDetail)
    )
}

function validateAdjustmentDetail(adjustmentDetail: any): adjustmentDetail is ClaimAdjustment['adjustmentDetails'][number] {
    return (
        !!adjustmentDetail &&
        isString(adjustmentDetail.adjustmentReasonCode) &&
        isSignedAmount(adjustmentDetail.adjustmentAmount) &&
        (adjustmentDetail.adjustmentQuantity === undefined || adjustmentDetail.adjustmentQuantity === '' || isAmount(adjustmentDetail.adjustmentQuantity))
    )
}

function validateReportInformation(reportInformation: any): reportInformation is ReportInformation {
    return (
        isString(reportInformation.attachmentReportTypeCode) &&
        isString(reportInformation.attachmentTransmissionCode) &&
        isString(reportInformation.attachmentControlNumber)
    );
}

function validateAddress(address: any): address is Address {
    return (
        isOptional(isString)(address.zipcode) &&
        isString(address.address1) &&
        isString(address.city) &&
        isString(address.state) &&
        isOptional(isString)(address.postalCode) &&
        isOptional(isString)(address.countryCode) &&
        isOptional(isString)(address.countrySubDivisionCode)
    )
}
