// Key
const i2go_key = {
    product_id: "22fcc261-457f-4349-9319-7c9aeb186963", //"4833ab1c-1528-4d19-bb12-ffd532f5c358",
    product_plan_id: "f2292958-45d6-4c6d-ab05-5d715ad40335", //"bc9586a4-51df-4991-8984-3c9b08edafe7",
    gap_product_id: "309706c6-f9a3-4a06-b9ed-29e24ac723a8",
    gap_product_plan_id: "14f4a34d-9186-4be5-9e40-24a6eba21a68",
    main_driver_code_id: "e3f43afd-9352-441f-87e3-4beae73dfedd"
}

// URL
const i2go_base = {
    type: "BASE",
    url: "https://limau-bo-prod.i2go.io"
}

const i2go_regUser = {
    type: "POST",
    url: "/api/v1/register/"
}

const i2go_getUser = {
    type: "GET",
    url: "/api/v3/business-partner-service/business-partners/me/"
}

const i2go_getUserById = {
    type: "GET",
    url: "/api/v3/business-partner-service/business-partners/{{partnerID}}/"
}

const i2go_getUserByEmail = {
    type: "GET",
    url: "/api/v3/business-partner-service/business-partners/?emailPrimary={{emailAddr}}"
}

const i2go_patchUser = {
    type: "PATCH",
    url: "/api/v3/business-partner-service/business-partners/{{user}}/"
}

const i2go_createUser = {
    type: "POST",
    url: "/api/v3/business-partner-service/business-partners/"
}

const i2go_listAddress = {
    type: "GET",
    url: "/api/v3/business-partner-service/addresses?businessPartnerId={{user}}}"
}

const i2go_addAddress = {
    type: "POST",
    url: "/api/v3/business-partner-service/addresses/"
}

const i2go_updAddress = {
    type: "PATCH",
    url: "/api/v3/business-partner-service/addresses/{{addressID}}"
}

const i2go_login = {
    type: "POST",
    url: "/api/v3/auth-service/multi-tokens/login/"
}

const i2go_vehicle_list = {
    type: "GET",
    url: "/api/v3/policy-service/incomplete-orders/?holder_id={{user}}&expand=items&limit=99"
}

const i2go_vehicle_detail = {
    type: "GET",
    url: "/api/v3/policy-service/items/{{vehicle}}"
}

const i2go_vehicle_search = {
    type: "POST",
    url: "/api/v1/ism/vehicle-info/"
}

const i2go_vehicle_add = {
    type: "POST",
    url: "/api/v3/policy-service/items/"
}

const i2go_vehicle_upd = {
    type: "PATCH",
    url: "/api/v3/policy-service/items/{{vehicle}}/"
}

const i2go_vehicle_information = {
    type: "GET",
    url: "/api/v3/vehicles-service/vehicles/?make={{make}}&carSeries={{model}}&yearOfMake={{year}}"
}

const i2go_vehicle_style = {
    type: "GET",
    url: "/api/v3/vehicles-service/vehicles/?nvic={{nvic}}"
}

const i2go_vehicle_ncd = {
    type: "POST",
    url: "/api/v1/ism/ncd-info/"
}

const i2go_choice_variant = {
    type: "GET",
    url: "/api/v3/vehicles-service/vehicles/?make={{make}}&carSeries={{model}}&yearOfMake={{year}}&fields=nvic,variant_custom"
}

const i2go_incomplete_add = {
    type: "POST",
    url: "/api/v3/policy-service/incomplete-orders/"
}

const i2go_incomplete_rate = {
    type: "PUT",
    url: "/api/v3/rating-service/quotes/{{incompleteOrderID}}/"
}

const i2go_incomplete_patch = {
    type: "PATCH",
    url: "/api/v3/policy-service/incomplete-orders/{{incompleteOrderID}}/"
}

const i2go_quotation_list = {
    type: "GET",
    url: "/api/v3/policy-service/incomplete-orders/?progress=80&expand=items"
}

const i2go_quotation_detail = {
    type: "GET",
    url: "/api/v3/policy-service/incomplete-orders/{{incompleteOrderID}}/?expand=items,policy"
}

const i2go_quotation_gen = {
    type: "POST",
    url: "/api/v3/policy-service/incomplete-orders/"
}

const i2go_invoice_list = {
    type: "GET",
    url: "/api/v3/payment-service/transaction/"
}

const i2go_policy_list = {
    type: "GET",
    url: "/api/v3/policy-service/policies/"
}

const i2go_policy_detail = {
    type: "GET",
    url: "/api/v3/policy-service/policies/{{policyID}}"
}

const i2go_policy_version_detail = {
    type: "GET",
    url: "/api/v3/policy-service/versions/{{versionID}}/?expand=policy"
}

const i2go_driver_list = {
    type: "GET",
    url: "/api/v3/business-partner-service/policy-relations/?policy_version_id={{versionID}}&relationshipTypeId={{relationID}}&expand=linked_business_partner"
}

const i2go_driver_detail = {
    type: "GET",
    url: "/api/v3/business-partner-service/business-partners/"
}

const i2go_driver_detail_specific = {
    type: "GET",
    url: "/api/v3/business-partner-service/business-partners/{{partnerID}}"
}

const i2go_driver_add = {
    type: "POST",
    url: "/api/v1/partner-relations/"
}

const i2go_driver_upd = {
    type: "PATCH",
    url: "/api/v3/business-partner-service/policy-relations/{{policyPartnerRelationID}}/"
}

const i2go_driver_del = {
    type: "DEL",
    url: "/api/v3/business-partner-service/policy-relations/{{policyPartnerRelationID}}/"
}

const i2go_bank_list = {
    type: "GET",
    url: "/api/v3/business-partner-service/bank-accounts/?businessPartnerId={{partnerID}}"
}

const i2go_bank_detail = {
    type: "GET",
    url: "/api/v3/business-partner-service/bank-accounts/"
}

const i2go_bank_add = {
    type: "POST",
    url: "/api/v3/business-partner-service/bank-accounts/"
}

const i2go_bank_upd = {
    type: "PATCH",
    url: "/api/v3/business-partner-service/bank-accounts/{{bankAccountID}}"
}

const i2go_bank_del = {
    type: "DELETE",
    url: "/api/v3/business-partner-service/bank-accounts/{{bankAccountID}}"
}

const i2go_get_sum_insured = {
    type: "GET",
    url: "/api/v1/ism/sum-insured/?nvic={{nvic}}&postCode={{postCode}}"
}

const i2go_get_ws_sum_insured = {
    type: "GET",
    url: "/api/v3/vehicles-service/vehicles/?nvic={{nvic}}"
}

const i2go_pay_later = {
    type: "POST",
    url: "/api/v3/payment-service/offline-payments/"
}

const i2go_pg_url = {
    type: "POST",
    url: "/api/v3/payment-service/ipay88/checkout/"
}

const i2go_add_relation = {
    type: "POST",
    url: "/api/v3/business-partner-service/policy-relations/"
}

const i2go_upd_veh_no = {
    type: "POST",
    url: "/api/v1/financial-link/covernote/activate/"
}

const i2go_create_activity = {
    type: "POST",
    url: "/api/v3/activity-service/activities/"
}

const i2go_topup = {
    type: "GET",
    url: "/api/v1/billing-service/topup?incompleteOrder={{incompleteOrderID}}"
}

const i2go_get_gap_eligibility = {
    type: "GET",
    url: "/api/v1/gap/check/eligibility?manufacturerYear={{manufacturerYear}}"
}

const i2go_get_vehicles = {
    type: "GET",
    url: "/api/v1/partner-records?partner={{user}}"
}

const i2go_get_quotation_price = {
    type: "GET",
    url: "/api/v1/pricing/{{incompleteOrderID}}/"
}

const i2go_validate_rules = {
    type: "PATCH",
    url: "/api/v3/policy-service/incomplete-orders/{{incompleteOrderID}}/"
}

const i2go_get_draft = {
    type: "GET",
    url: "/api/v3/policy-service/versions/?title=MTA&fields=self,incomplete_order&policyId={{policyID}}&state=Draft"
}

const i2go_draft = {
    type: "PATCH",
    url: "/api/v3/policy-service/policies/{{policyID}}/"
}

const i2go_ncd_information = {
    type: "POST",
    url: "/api/v1/ism/ncd-info/"
}

const i2go_ncd_percentage = {
    type: "GET",
    url: "/api/v3/i2go-choice-service/choices?fields=key,value&choice_type_slug=ncd_score&key={{key}}"
}

const i2go_create_draft = {
    type: "PATCH",
    url: "/api/v3/policy-service/policies/{{policyID}}/"
}

const i2go_preview_draft = {
    type: "PATCH",
    url: "/api/v3/policy-service/policies/{{policyID}}/"
}

const i2go_attachment_list = {
    type: "GET",
    url: "/api/v3/activity-service/file-attachments/?object_id={{policyVersionID}}"
}

const i2go_attachment_add = {
    type: "POST",
    url: "/api/v3/activity-service/file-attachments/"
}

const i2go_payment_history = {
    type: "GET",
    url: "/api/v1/billing-service/app/payments?policies={{policy_number}}"
}

const i2go_payment_history_byUser = {
    type: "GET",
    url: "/api/v1/billing-service/app/payments?user={{user}}"
}

const i2go_upcoming_payment = {
    type: "GET",
    url: "/api/v1/billing-service/app/upcoming-payments?policies={{policy_number}}"
}

const i2go_upcoming_payment_byUser = {
    type: "GET",
    url: "/api/v1/billing-service/app/upcoming-payments?user={{user}}"
}

const i2go_policy_cancellation = {
    type: "DELETE",
    url: "/api/v3/policy-service/policies/{{policyID}}/"
}

// Choices
const i2go_choice_postCode = {
    type: "GET",
    url: "/api/v3/i2go-choice-service/choices?fields=key,value&choice_type_slug=postcode_master&key={{postCode}}"
}

const i2go_choice_addPerils = {
    type: "GET",
    url: "/api/v3/i2go-choice-service/choices?fields=key,value&choice_type_slug=optional_coverages"
}

const i2go_choice_makemodel = {
    type: "GET",
    url: "/api/v1/process-vehicle/"
}

const i2go_choice_relations = {
    type: "GET",
    url: "/api/v3/business-partner-service/policy-relation-types?code={{RELATION}}"
}

const i2go_choice_states = {
    type: "GET",
    url: "/api/v3/i2go-choice-service/choices?fields=key,value&choiceTypeSlug=state&key={{STATE}}"
}

const i2go_choice_activity_category = {
    type: "GET",
    url: "/api/v3/activity-service/categories?fields=self,title,slug&slug={{ACTIVITY}}"
}

const i2go_choice_activity_attributes = {
    type: "GET",
    url: "/api/v3/activity-service/attributes?activity_type={{activityCategoryID}}"
}

const i2go_financed_by = {
    type: "GET",
    url: "/api/v3/i2go-choice-service/choices?fields=key,value&choiceTypeSlug=financed-by&key={{bank_name}}"
}

const i2go_nationality = {
    type: "GET",
    url: "/api/v3/i2go-choice-service/choices?fields=key,value&choice_type_slug=country&key={{nationality}}"
}

const i2go_claim = {
    type: "GET",
    url: "/api/v3/policy-service/claims?number={{claimnumber}}"
}

const i2go_claim_with_policyversionid = {
    type: "GET",
    url: "/api/v3/policy-service/claims?policyVersionId={{policyversionid}}"
}

const i2go_check_eligibility = {
    type: "POST",
    url: "/api/v1/claims/app/check-eligibility/"
}

const i2go_create_claim = {
    type: "POST",
    url: "/api/v1/claims/app/"
}

const i2go_update_risk = {
    type: "POST",
    url: "/api/v1/policies/check-risk"
}

const i2go_bank_name = {
    type: "GET",
    url: "/api/v3/i2go-choice-service/choices?fields=key,value&choice_type_slug=bank-code"
}

const i2go_claim_type = {
    type: "GET",
    url: "/api/v3/i2go-choice-service/choices?fields=key,value&choice_type_slug=claim-type&key={{key}}"
}

module.exports = {
    i2go_key,
    i2go_base,
    i2go_regUser,
    i2go_getUser,
    i2go_getUserById,
    i2go_getUserByEmail,
    i2go_patchUser,
    i2go_createUser,
    i2go_listAddress,
    i2go_addAddress,
    i2go_updAddress,
    i2go_login,
    i2go_vehicle_list,
    i2go_vehicle_detail,
    i2go_vehicle_add,
    i2go_vehicle_upd,
    i2go_vehicle_information,
    i2go_vehicle_search,
    i2go_vehicle_style,
    i2go_vehicle_ncd,
    i2go_incomplete_add,
    i2go_incomplete_rate,
    i2go_incomplete_patch,
    i2go_quotation_list,
    i2go_quotation_detail,
    i2go_quotation_gen,
    i2go_invoice_list,
    i2go_policy_list,
    i2go_policy_detail,
    i2go_policy_version_detail,
    i2go_driver_list,
    i2go_driver_detail,
    i2go_driver_add,
    i2go_driver_upd,
    i2go_driver_del,
    i2go_bank_list,
    i2go_bank_detail,
    i2go_bank_add,
    i2go_bank_upd,
    i2go_bank_del,
    i2go_choice_postCode,
    i2go_choice_addPerils,
    i2go_choice_makemodel,
    i2go_choice_variant,
    i2go_get_sum_insured,
    i2go_get_ws_sum_insured,
    i2go_pay_later,
    i2go_choice_relations,
    i2go_pg_url,
    i2go_add_relation,
    i2go_choice_states,
    i2go_upd_veh_no,
    i2go_create_activity,
    i2go_choice_activity_category,
    i2go_choice_activity_attributes,
    i2go_topup,
    i2go_get_gap_eligibility,
    i2go_get_vehicles,
    i2go_financed_by,
    i2go_get_quotation_price,
    i2go_validate_rules,
    i2go_driver_detail_specific,
    i2go_get_draft,
    i2go_draft,
    i2go_ncd_information,
    i2go_nationality,
    i2go_ncd_percentage,
    i2go_claim,
    i2go_check_eligibility,
    i2go_create_claim,
    i2go_create_draft,
    i2go_preview_draft,
    i2go_claim_with_policyversionid,
    i2go_attachment_list,
    i2go_update_risk,
    i2go_attachment_add,
    i2go_payment_history,
    i2go_payment_history_byUser,
    i2go_upcoming_payment,
    i2go_upcoming_payment_byUser,
    i2go_bank_name,
    i2go_policy_cancellation,
    i2go_claim_type
}
