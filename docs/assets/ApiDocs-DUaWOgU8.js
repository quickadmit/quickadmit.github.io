import{_ as g,o as n,c as r,a as e,F as l,r as c,t as a,b as u,n as h,f}from"./index-SCwgZH7C.js";const _="/assets/api_hero_security-vke8F8fY.png",q=`curl --request GET \\
  --url 'https://app.quickadmit.com/api/v2/payers?page=1&limit=25' \\
  --header 'Authorization: Bearer <your_api_key>'`,P=`{
  "payer": {
    "id": 1234,
    "name": "Example Health Plan"
  },
  "schema": {
    "combos": [
      ["memberId", "patientBirthDate"],
      ["memberId", "patientBirthDate", "patientFirstName", "patientLastName"]
    ],
    "fields": {
      "memberId": {
        "name": "memberId",
        "label": "Patient ID",
        "type": "text",
        "allowed": true,
        "required": true
      },
      "patientBirthDate": {
        "name": "patientBirthDate",
        "label": "Patient Birth Date",
        "type": "date",
        "allowed": true,
        "required": true,
        "min": "1900-01-01",
        "max": "2026-08-10"
      },
      "subscriberRelationship": {
        "name": "subscriberRelationship",
        "label": "Patient's Relationship to Subscriber",
        "type": "choice",
        "allowed": true,
        "required": true,
        "multiple": false,
        "options": [
          { "id": "18", "name": "Self" },
          { "id": "01", "name": "Spouse" },
          { "id": "19", "name": "Child" }
        ]
      },
      "serviceType": {
        "name": "serviceType",
        "label": "Service Type",
        "type": "choice",
        "allowed": true,
        "required": true,
        "multiple": true,
        "options": [
          { "id": "MH", "name": "Mental Health" },
          { "id": "98", "name": "Professional Visit - Office" }
        ]
      }
    }
  }
}`,w=`{
  "code": 400,
  "status": "Bad Request",
  "message": "limit must be less than or equal to 100"
}`,y=`{
  "inquiry": {
    "id": "inq_01HZXAMPLE000000000000",
    "patient_first_name": "John",
    "patient_last_name": "Smith",
    "member_id": "QA123456789",
    "date": "08/10/2026",
    "status": "complete",
    "plan_status": "active",
    "user": { "id": 1001, "name": "API Owner" },
    "payer": { "id": 1234, "name": "Example Health Plan" },
    "provider": { "id": 42, "name": "Example Recovery Center" },
    "coverage": {
      "status": "complete",
      "payer_name": "Example Health Plan",
      "patient": {
        "first_name": "John",
        "last_name": "Smith",
        "relationship": "Self",
        "dob": "1997-05-23T00:00:00.000+0000"
      },
      "subscriber": {
        "first_name": "John",
        "last_name": "Smith",
        "member_id": "QA123456789"
      },
      "plan": {
        "status": "active",
        "coverage_start": "2026-01-01T00:00:00.000+0000",
        "benefit_groups": [
          {
            "name": "Mental Health",
            "status_details": [
              { "type": "Status", "status": "Active Coverage" }
            ],
            "benefits": [
              { "type": "Amount", "amount": "Deductible", "network": "In Network", "Value": 500 }
            ]
          }
        ]
      }
    },
    "alerts": [
      { "id": 12, "message": "Verify benefits before admission", "color": "yellow" }
    ],
    "record_updates": [
      {
        "field": "patientBirthDate",
        "message": "Date of birth '05/23/1997' was normalized to '1997-05-23'",
        "submitted": "05/23/1997",
        "returned": "1997-05-23"
      }
    ]
  }
}`,A=`{
  "inquiry": {
    "id": "inq_01HZXAMPLE000000000000",
    "is_archived": true
  }
}`,k=`{
  "inquiries": [
    {
      "id": "inq_01HZXAMPLE000000000000",
      "patient_first_name": "John",
      "patient_last_name": "Smith",
      "user": { "id": 1001, "name": "API Owner" },
      "payer": { "id": 1234, "name": "Example Health Plan" },
      "provider": { "id": 42, "name": "Example Recovery Center" },
      "date": "08/10/2026",
      "status": "complete",
      "plan_status": "active",
      "is_archived": false
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 25
}`,v=`{
  "blanket_vob": {
    "id": "bvob_01HZXAMPLE0000000000",
    "patient_first_name": "John",
    "patient_last_name": "Smith",
    "member_id": "QA123456789",
    "dob": "05/23/1997",
    "date": "08/10/2026",
    "status": "complete",
    "user": { "id": 1001, "name": "API Owner" },
    "provider": { "id": 42, "name": "Example Recovery Center" },
    "payers": [
      {
        "status": "Active",
        "payer_name": "Example Health Plan",
        "payer_id": 1234,
        "member_id": "QA123456789",
        "effective_date": "01/01/2026",
        "plan_name": "Example PPO",
        "plan_response": {
          "api_response_code": "0",
          "api_response_message": "Processed",
          "deductible_oop_summary": {
            "in_network": {
              "individual_deductible": "$1,000",
              "individual_deductible_remaining": "$250"
            }
          }
        }
      }
    ]
  }
}`,I=`{
  "blanket_vobs": [
    {
      "id": "bvob_01HZXAMPLE0000000000",
      "patient_first_name": "John",
      "patient_last_name": "Smith",
      "member_id": "QA123456789",
      "user": { "id": 1001, "name": "API Owner" },
      "provider": { "id": 42, "name": "Example Recovery Center" },
      "payers": [
        { "id": 1234, "name": "Example Health Plan", "status": "Active" }
      ],
      "date": "08/10/2026",
      "status": "complete",
      "is_archived": false
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 25
}`,S=`{
  "states": [
    { "name": "California", "abbreviation": "CA" },
    { "name": "Texas", "abbreviation": "TX" }
  ]
}`,E=`{
  "payers": [
    { "id": 1234, "name": "Example Health Plan" }
  ],
  "total": 1,
  "page": 1,
  "limit": 25
}`,D=`{
  "payer_outages": [
    {
      "payer_name": "Example payer",
      "payer_code": "EXAMPLE",
      "failing_percent": 66.67,
      "status": "high"
    }
  ]
}`,b=`{
  "patient_verification": {
    "id": "01KBC8NQ0A0000000000000001",
    "patient_first_name": "JANE",
    "patient_last_name": "DOE",
    "dob": "01/02/1980",
    "status": "complete",
    "patients_found": 1,
    "patients": [
      {
        "first_name": "JANE",
        "middle_name": "A",
        "last_name": "DOE",
        "dob": "01/02/1980",
        "ssn": "1234",
        "match_score": 96,
        "address": {
          "address_line1": "1 EXAMPLE STREET",
          "address_line2": "APT 2",
          "city": "LOS ANGELES",
          "state": "CA",
          "zip_code": "90001",
          "reported_date": "01/01/2026"
        }
      }
    ],
    "date": "12/01/2026",
    "user": "Example Manager"
  }
}`,T=`{
  "patient_verifications": [
    {
      "id": "01KBC8NQ0A0000000000000001",
      "patient_first_name": "JANE",
      "patient_last_name": "DOE",
      "dob": "01/02/1980",
      "status": "complete",
      "patients_found": 1,
      "date": "12/01/2026",
      "user": "Example Manager"
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 25
}`,x=`{
  "providers": [
    { "id": 42, "name": "Example Recovery Center" }
  ],
  "total": 1,
  "page": 1,
  "limit": 25
}`,O=`{
  "provider": {
    "id": 42,
    "name": "Example Recovery Center"
  }
}`,B=`{
  "service_codes": [
    { "code": "MH", "name": "Mental Health" },
    { "code": "CG", "name": "Mental Health Facility - Inpatient" },
    { "code": "CH", "name": "Mental Health Facility - Outpatient" },
    { "code": "CE", "name": "Mental Health Provider - Inpatient" },
    { "code": "CF", "name": "Mental Health Provider - Outpatient" },
    { "code": "AI", "name": "Substance Abuse" },
    { "code": "CI", "name": "Substance Abuse Facility - Inpatient" },
    { "code": "CJ", "name": "Substance Abuse Facility - Outpatient" },
    { "code": "98", "name": "Professional (Physician) Visit - Office" }
  ]
}`,R=[{id:"providers",title:"Providers",description:"Providers identify the facility or account location used when QuickAdmit submits coverage requests. Use them to select the correct providerId for eligibility and Blanket VOB workflows without sending full facility details on every request.",endpoints:[{method:"GET",path:"/providers",title:"List providers",description:"Returns providers available to the account with pagination.",query:["page","limit"],queryExample:"/providers?page=1&limit=25",request:null,response:x},{method:"GET",path:"/providers/{id}",title:"Get provider",description:"Returns one provider by ID.",query:[],request:null,response:O}],fieldSections:[{title:"Response fields",description:"Provider responses are intentionally small so callers can select the right facility without exposing setup details.",fields:[{name:"provider.id",description:"Provider ID to send in create requests."},{name:"provider.name",description:"Display name shown for the facility."},{name:"total",description:"Total matching providers before pagination on list responses."},{name:"page",description:"Current page number used for the list response."},{name:"limit",description:"Page size used for the list response."}]}]},{id:"payers",title:"Payers",description:"Payers represent the supported health plans that can receive eligibility requests. Search payers to choose the right plan, then load the payer schema before creating an inquiry. The schema is the contract for the inquiry request: it tells you which fields to collect, which field combination to use, and which service codes are accepted for that payer.",endpoints:[{method:"GET",path:"/payers",title:"List or search payers",description:"Returns enabled payers. The example searches payer names with pagination.",query:["query","page","limit"],queryExample:"/payers?query=Aetna&page=1&limit=25",request:null,response:E},{method:"GET",path:"/payers/{id}",title:"Get payer schema",description:"Returns the payer plus the supported schema fields used to build POST /inquiries. Read schema.fields for request field definitions and schema.combos for valid required-field combinations.",query:[],request:null,response:P},{method:"GET",path:"/payers/outages",title:"List payer outages",description:"Returns outages reported by pVerify, cached for one hour. This endpoint is not paginated and does not create an inquiry or consume Patient Verifier usage. An absent payer is not proof that it is healthy. No reported outages returns an empty payer_outages array; a provider-fetch failure returns HTTP 500 with message failed to fetch payer outages.",query:[],request:null,response:D}],fieldSections:[{title:"Query fields",description:"Search is optional; omit query to browse enabled payers with pagination.",fields:[{name:"query",description:"Optional payer search text."},{name:"page",description:"Page number. Defaults to 1."},{name:"limit",description:"Page size. Defaults to 25 and cannot exceed 100."}]},{title:"Payer response fields",description:"The payer object identifies the plan. The schema object explains how to build an eligibility inquiry for that payer.",fields:[{name:"payer.id",description:"Payer ID to send as payerId in eligibility create requests."},{name:"payer.name",description:"Payer display name."},{name:"total",description:"Total matching payers before pagination on list responses."}]},{title:"Payer outage response fields",description:"Outage values in the example are fictional. Severity is based on the reported failing percentage.",fields:[{name:"payer_outages[].payer_name",description:"Payer name reported by pVerify."},{name:"payer_outages[].payer_code",description:"pVerify payer code, separate from the QuickAdmit payer ID used as payerId."},{name:"payer_outages[].failing_percent",description:"Percentage of failing transactions; decimal values are supported."},{name:"payer_outages[].status",description:"low: greater than 0% through 33%; medium: greater than 33% through 65%; high: greater than 65%."}]},{title:"Schema fields",description:"Every key under schema.fields is a supported field you can send in POST /inquiries. Unsupported and internal provider fields are omitted.",fields:[{name:"schema.fields.<field>.name",description:"Request key to send, for example memberId or patientBirthDate."},{name:"schema.fields.<field>.label",description:"Human-readable label you can show in your form."},{name:"schema.fields.<field>.type",description:"Expected input type, such as text, date, or choice."},{name:"schema.fields.<field>.required",description:"Whether the payer marks this field as required."},{name:"schema.fields.<field>.allowed",description:"Whether this field can be sent for this payer."},{name:"schema.fields.<field>.options",description:"Allowed values for choice fields. Send the option id, not the display name."},{name:"schema.fields.subscriberRelationship.options",description:"Relationships supported by this payer. Send the selected option id as subscriberRelationship."},{name:"schema.fields.serviceType.options",description:"Service codes available for this payer. Use GET /service-codes for the full supported catalog."}]},{title:"Using schema in POST /inquiries",description:"Pick one combo you can satisfy, send every field in that combo, and send the combo index as selectedCombo.",fields:[{name:"schema.combos",description:"Valid required-field combinations. Each array contains request field names."},{name:"schema.combos[0]",description:"If you use the first combo, send selectedCombo: 0 in POST /inquiries."},{name:"memberId / patientBirthDate",description:"Example fields from a combo. Send them as top-level inquiry request fields."},{name:"subscriberRelationship",description:"When returned by the payer schema, send one id from schema.fields.subscriberRelationship.options."},{name:"serviceType",description:"Send one service code or an array of codes from schema.fields.serviceType.options."},{name:"payerId",description:"Use payer.id from this response."}]}]},{id:"service-codes",title:"Service Codes",description:"Service codes describe the care categories used on eligibility requests. Use this catalog for supported code names, then use the payer schema to choose the serviceType values available for a specific payer.",endpoints:[{method:"GET",path:"/service-codes",title:"List service codes",description:"Returns the supported service code catalog. This endpoint is not paginated.",query:[],request:null,response:B}],fieldSections:[{title:"Response fields",description:"Send the code value in serviceType when it is allowed by the selected payer schema.",fields:[{name:"service_codes[].code",description:"Service code value, for example MH or 98."},{name:"service_codes[].name",description:"Human-readable service category name."}]}]},{id:"eligibility",title:"Eligibility",description:"Eligibility checks verify a patient's coverage with a specific payer. They return coverage and benefits details when available, which helps estimate patient responsibility such as copayments, deductibles, coinsurance, and out-of-pocket maximums.",endpoints:[{method:"POST",path:"/inquiries",title:"Create eligibility inquiry",description:"Creates a real-time eligibility inquiry and returns the created inquiry detail, including the current status and result details when available. Use GET /inquiries/{id} later when you need to refresh the stored result.",query:[],request:`{
  "providerId": 42,
  "payerId": 1234,
  "memberId": "QA123456789",
  "patientBirthDate": "05/23/1997",
  "patientFirstName": "John",
  "patientLastName": "Smith",
  "subscriberRelationship": "18",
  "serviceType": ["MH", "98"],
  "asOfDate": "08/10/2026",
  "selectedCombo": 0
}`,response:y},{method:"GET",path:"/inquiries",title:"List eligibility inquiries",description:"Returns stored inquiries for your account. The example filters by member and payer.",query:["memberId","payerId","page","limit"],queryExample:"/inquiries?memberId=QA123456789&payerId=1234&page=1&limit=25",request:null,response:k},{method:"GET",path:"/inquiries/{id}",title:"Get eligibility inquiry",description:"Returns one inquiry with coverage details when they are stored.",query:[],request:null,response:y},{method:"PATCH",path:"/inquiries/{id}",title:"Update eligibility inquiry",description:"Archives or restores one inquiry for your account.",query:[],request:`{
  "isArchived": true
}`,response:A}],fieldSections:[{title:"Create request fields",description:"Required patient fields can vary by payer. Use GET /payers/{id} before submitting.",fields:[{name:"providerId",description:"Provider ID returned by GET /providers."},{name:"payerId",description:"Payer ID returned by GET /payers."},{name:"memberId",description:"Subscriber or member identifier."},{name:"patientBirthDate",description:"Required format: MM/DD/YYYY (date only; no time or timezone)."},{name:"patientFirstName",description:"Patient first name when required by the payer schema."},{name:"patientLastName",description:"Patient last name when required by the payer schema."},{name:"subscriberRelationship",description:"Relationship option id from schema.fields.subscriberRelationship.options for the selected payer."},{name:"serviceType",description:"Service code or array of codes allowed by the payer schema."},{name:"asOfDate",description:"Required format: MM/DD/YYYY (date only; no time or timezone). Defaults to today when omitted."},{name:"selectedCombo",description:"Zero-based index from schema.combos matching the fields you send."}]},{title:"List filters",description:"Use these query parameters on GET /inquiries.",fields:[{name:"memberId",description:"Filter results by member ID."},{name:"payerId",description:"Filter results by payer ID."},{name:"page",description:"Page number. Defaults to 1."},{name:"limit",description:"Page size. Defaults to 25 and cannot exceed 100."}]},{title:"Update request fields",description:"Use PATCH /inquiries/{id} to change the archive state of one inquiry.",fields:[{name:"isArchived",description:"Set true to archive the inquiry, or false to restore it."}]},{title:"Response fields",description:"Create and detail responses return the full inquiry object. List responses return compact inquiry rows for history screens.",fields:[{name:"inquiry.id",description:"QuickAdmit inquiry ID."},{name:"patient_first_name / patient_last_name",description:"Patient name stored on the inquiry."},{name:"member_id",description:"Member ID when available."},{name:"date",description:"Inquiry created date formatted as MM/DD/YYYY."},{name:"status",description:"Processing status, for example pending, complete, error, expired, or draft."},{name:"plan_status",description:"Eligibility plan status, for example active, inactive, unknown, or unavailable."},{name:"is_archived",description:"Whether the inquiry is archived."},{name:"payer",description:"Payer object with id and name."},{name:"provider",description:"Provider object with id and name."},{name:"coverage",description:"Readable eligibility result details when stored."},{name:"coverage.patient.relationship",description:"Relationship returned by the payer in the stored coverage result; separate from the submitted subscriberRelationship option id."},{name:"alerts",description:"Account alerts that matched the inquiry result."},{name:"alerts[].message",description:"Alert text configured for the account."},{name:"alerts[].color",description:"Alert color configured for display, such as yellow."},{name:"record_updates",description:"Notes for submitted values that differ from returned coverage details."},{name:"record_updates[].field",description:"Request field that differs, such as memberId, patientBirthDate, or patientName."},{name:"record_updates[].message",description:"Ready-to-display update note for the customer record."},{name:"record_updates[].submitted / record_updates[].returned",description:"Submitted value and returned value for the field."},{name:"remote_errors",description:"Eligibility result errors returned with an otherwise stored result."}]}]},{id:"blanket-vob",title:"Blanket VOB",description:"Blanket VOB helps find a patient's active health plans using demographic information such as name, date of birth, and state. It is useful when the payer is unknown or when a standard eligibility check is not possible.",endpoints:[{method:"POST",path:"/blanket-vobs",title:"Create Blanket VOB",description:"Runs a Blanket VOB search using patient demographics. Requires Blanket VOB access.",query:[],request:`{
  "providerId": 42,
  "patientState": "CA",
  "patientFirstName": "John",
  "patientLastName": "Smith",
  "patientDOB": "05/23/1997",
  "doS_StartDate": "08/10/2026",
  "doS_EndDate": "08/10/2026"
}`,response:v},{method:"GET",path:"/blanket-vobs/patient-states",title:"List patient states",description:"Returns the state names and abbreviations accepted by Blanket VOB create requests.",query:[],request:null,response:S},{method:"GET",path:"/blanket-vobs",title:"List Blanket VOBs",description:"Returns stored Blanket VOB searches. The example filters by member and payer.",query:["memberId","payerId","page","limit"],queryExample:"/blanket-vobs?memberId=QA123456789&payerId=1234&page=1&limit=25",request:null,response:I},{method:"GET",path:"/blanket-vobs/{id}",title:"Get Blanket VOB",description:"Returns one Blanket VOB with readable payer and plan details.",query:[],request:null,response:v}],fieldSections:[{title:"Create request fields",description:"Use synthetic test patients when building locally or sharing examples.",fields:[{name:"providerId",description:"Provider ID returned by GET /providers."},{name:"patientState",description:"Two-letter abbreviation returned by GET /blanket-vobs/patient-states."},{name:"patientFirstName",description:"Patient first name."},{name:"patientLastName",description:"Patient last name."},{name:"patientDOB",description:"Required format: MM/DD/YYYY (date only; no time or timezone)."},{name:"doS_StartDate",description:"Required format: MM/DD/YYYY (date only; no time or timezone)."},{name:"doS_EndDate",description:"Required format: MM/DD/YYYY (date only; no time or timezone)."},{name:"patientSSN",description:"Optional patient SSN when available."}]},{title:"Patient state response fields",description:"Use the abbreviation in a Blanket VOB create request.",fields:[{name:"states[].name",description:"Human-readable state name."},{name:"states[].abbreviation",description:"Two-letter value to send as patientState."}]},{title:"List filters",description:"Use these query parameters on GET /blanket-vobs.",fields:[{name:"memberId",description:"Filter results by member ID."},{name:"payerId",description:"Filter results by payer ID."},{name:"page",description:"Page number. Defaults to 1."},{name:"limit",description:"Page size. Defaults to 25 and cannot exceed 100."}]},{title:"Response fields",description:"Detail responses include payer-specific plan details when available.",fields:[{name:"blanket_vob.id",description:"QuickAdmit Blanket VOB ID."},{name:"patient_first_name / patient_last_name",description:"Patient name stored on the Blanket VOB."},{name:"member_id",description:"Member ID found or used for the search."},{name:"status",description:"Request status, for example pending, complete, or error."},{name:"provider",description:"Provider object with id and name."},{name:"payers",description:"Payer results found for the patient."},{name:"payers[].plan_response",description:"Readable plan details such as deductible, out-of-pocket, contacts, and service details."},{name:"remote_errors",description:"Result errors returned with an otherwise stored result."}]}]},{id:"patient-verifier",title:"Patient Verifier",description:"Find and confirm patient information, including address, DOB, and SSN, using demographic details. Only a last name is required. Searches and saved history belong to the account associated with the API key; hidden records are excluded. The examples below use fictional patient information.",endpoints:[{method:"POST",path:"/patient-verifications",title:"Create patient verification",description:"Creates a search and returns HTTP 200 with the saved verification. Check status for pending, complete, no_match, or error; HTTP 200 alone does not mean a match was found. Each accepted POST counts as one verification, including repeated criteria, reused results, and provider errors. It does not create an Inquiry or Blanket VOB.",query:[],request:`{
  "patientFirstName": "Jane",
  "patientMiddleName": "A",
  "patientLastName": "Doe",
  "patientDOB": "01/02/1980",
  "patientSSN": "1234",
  "address": {
    "addressLine1": "1 Example Street",
    "addressLine2": "Apt 2",
    "city": "Los Angeles",
    "state": "CA",
    "zipCode": "90001"
  }
}`,response:b},{method:"GET",path:"/patient-verifications",title:"List patient verifications",description:"Returns saved history, newest first, without refreshing pending rows. List rows omit the patients match payload. No results returns an empty patient_verifications array and total: 0. Patient name and DOB filters are combined with OR; account scope and status apply to every result.",query:["patientFirstName","patientLastName","patientDOB","status","page","limit"],queryExample:"/patient-verifications?patientLastName=Doe&status=complete&page=1&limit=25",request:null,response:T},{method:"GET",path:"/patient-verifications/{id}",title:"Get patient verification",description:"Returns the saved detail. A pending verification with a provider request ID is checked for an updated result while the subscription has a current billing period. If that check fails, HTTP 200 still returns the saved verification without a refresh warning. Poll this endpoint again later if status remains pending; there is no separate refresh endpoint. GET does not consume another verification. Missing, hidden, or inaccessible records return 404; an initial storage-read failure can return 500.",query:[],request:null,response:b}],fieldSections:[{title:"Create request fields",description:'A minimum request is {"patientLastName":"Doe"}. All other fields are optional. Names and address text are trimmed, repeated whitespace is collapsed, and text is normalized to uppercase.',fields:[{name:"patientLastName",description:"Required and cannot be blank. Maximum 250 characters."},{name:"patientFirstName / patientMiddleName",description:"Optional; maximum 250 characters each."},{name:"patientDOB",description:"Optional calendar date in MM/DD/YYYY format, without a time or timezone. Invalid dates and future DOBs are rejected."},{name:"patientSSN",description:"Optional last four digits or full nine-digit SSN. Spaces and hyphens are removed before validation."},{name:"address.addressLine1 / address.addressLine2 / address.city",description:"Optional; maximum 250 characters each."},{name:"address.state",description:"Optional supported two-letter US state abbreviation."},{name:"address.zipCode",description:"Optional five-digit ZIP or ZIP+4, such as 90001 or 90001-1234."}]},{title:"List filters",description:"Use these query parameters on GET /patient-verifications. Multiple patient-name/DOB filters match any of those patient criteria.",fields:[{name:"patientFirstName / patientLastName",description:"Optional case-insensitive partial name searches."},{name:"patientDOB",description:"Optional exact DOB match in MM/DD/YYYY format."},{name:"status",description:"Optional exact pending, complete, no_match, or error filter."},{name:"page / limit",description:"Defaults to page 1 and limit 25; maximum limit is 100."}]},{title:"Response fields and statuses",description:"Create and detail responses use patient_verification; history uses patient_verifications. Only complete results include matched patients. The patients array is empty for pending, no_match, and error results.",fields:[{name:"id",description:"QuickAdmit verification ID used by the details endpoint."},{name:"patient_first_name / patient_last_name / dob",description:"Patient search criteria stored on the verification. DOB uses MM/DD/YYYY."},{name:"status",description:"pending: awaiting a final result; complete: matches returned; no_match: search completed without matches; error: verification could not be completed."},{name:"patients_found",description:"Number of matched patients, separate from the number of billable searches."},{name:"patients[]",description:"Matched patient first_name, middle_name, last_name, dob, ssn, match_score, and address. Omitted from list rows."},{name:"patients[].match_score",description:"Number from 0 through 99, or null when unavailable."},{name:"patients[].address",description:"Provider-returned address_line1, address_line2, city, state, zip_code, and reported_date. Patient details, including SSN and reported_date, reflect the provider result."},{name:"message",description:"Included on error details with a readable failure message."},{name:"date",description:"Creation date in America/Los_Angeles, formatted as MM/DD/YYYY."},{name:"user",description:"Name of the active account manager attributed to the API-created verification."}]},{title:"Usage, retries, and errors",description:"Each accepted POST is a separate submission. There is no client request ID or idempotency key. After a timeout, check saved history before submitting again. Input validation failures and requests rejected before reservation do not consume usage; GET requests do not consume usage.",fields:[{name:"Allowance",description:"Accepted searches count toward the current billing-period allowance. Additional usage requires the Patient Verifier billing item for the current plan. Multiple matches still count as one verification."},{name:"400",description:"Malformed create JSON or invalid history filters."},{name:"403",description:"Allowance reached without additional billing, or no qualifying subscription with a current billing period. Standard API access checks also apply."},{name:"409",description:"The account has no active manager for API attribution."},{name:"422",description:'Invalid create fields return an errors object. Missing last name returns {"errors":{"patientLastName":"Last name is required."}}.'}]}]}],C=[{id:"overview",label:"Overview"},{id:"quickstart",label:"Quickstart"},{id:"authentication",label:"Authentication"},{id:"providers",label:"Providers"},{id:"payers",label:"Payers"},{id:"service-codes",label:"Service Codes"},{id:"eligibility",label:"Eligibility"},{id:"blanket-vob",label:"Blanket VOB"},{id:"patient-verifier",label:"Patient Verifier"},{id:"pagination",label:"Pagination and errors"},{id:"testing",label:"Testing safely"}],M={name:"ApiDocs",data(){return{navItems:C,activeSectionId:"overview",activeSectionFrame:null,heroImage:_,quickstartCode:q,errorExample:w,endpointGroups:R,workflowSteps:[{number:"1",title:"Sign in",body:"Log in to the QuickAdmit account that has API Access enabled."},{number:"2",title:"Open API Access",body:"Go to API Access from account settings and review the keys issued for the account."},{number:"3",title:"Copy a key",body:"Copy an active API key and store it securely in your application configuration."},{number:"4",title:"Call the API",body:"Use any REST client or backend HTTP client and include Authorization: Bearer <your_api_key> on every request."}]}},mounted(){window.addEventListener("scroll",this.queueActiveSectionUpdate,{passive:!0}),window.addEventListener("resize",this.queueActiveSectionUpdate),this.$nextTick(this.updateActiveSection)},beforeUnmount(){window.removeEventListener("scroll",this.queueActiveSectionUpdate),window.removeEventListener("resize",this.queueActiveSectionUpdate),this.activeSectionFrame&&window.cancelAnimationFrame(this.activeSectionFrame)},methods:{queueActiveSectionUpdate(){this.activeSectionFrame||(this.activeSectionFrame=window.requestAnimationFrame(()=>{this.activeSectionFrame=null,this.updateActiveSection()}))},updateActiveSection(){const d=this.navItems.map(p=>document.getElementById(p.id)).filter(Boolean);if(!d.length)return;let t=d[0].id;d.forEach(p=>{p.getBoundingClientRect().top<=140&&(t=p.id)}),window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4&&(t=d[d.length-1].id),this.activeSectionId=t}}},L={class:"api-docs-page"},N={class:"docs-shell"},Y={class:"docs-sidebar","aria-label":"API documentation navigation"},H=["href","aria-current"],G={class:"docs-content"},V={class:"docs-header",id:"overview"},F={class:"docs-header-content"},U={class:"docs-header-visual","aria-hidden":"true"},Q=["src"],z={class:"doc-section",id:"quickstart"},J={class:"step-grid"},j={class:"code-block"},X=["id"],Z={class:"section-heading"},W={class:"endpoint-header"},K={key:0,class:"query-example"},$={key:0},ee={class:"code-block"},te={class:"code-block"},ie={class:"field-section-grid"},ae={key:0},se={class:"field-list"},ne={class:"doc-section",id:"pagination"},re={class:"code-block"};function oe(d,t,p,de,o,le){return n(),r("div",L,[e("section",N,[e("aside",Y,[t[0]||(t[0]=e("div",{class:"sidebar-title"},"QuickAdmit API",-1)),(n(!0),r(l,null,c(o.navItems,s=>(n(),r("a",{key:s.id,href:"#"+s.id,class:h({active:o.activeSectionId===s.id}),"aria-current":o.activeSectionId===s.id?"location":null},a(s.label),11,H))),128))]),e("article",G,[e("header",V,[e("div",F,[t[1]||(t[1]=e("div",{class:"docs-header-copy"},[e("div",{class:"eyebrow"},"API documentation"),e("h1",null,"QuickAdmit API"),e("p",null," Build directly into QuickAdmit's eligibility, Blanket VOB, Patient Verifier, and payer outage workflows. The API is designed around a single app entry point, API-key authentication, and account-level access. ")],-1)),e("div",U,[e("img",{src:o.heroImage,alt:""},null,8,Q)])])]),e("section",z,[t[2]||(t[2]=e("h2",null,"Quickstart",-1)),t[3]||(t[3]=e("p",null," Start in the QuickAdmit app. Sign in to your account, open API Access, and copy an active API key. Every API request must include that key in the authorization header. After that, use any REST client or backend service to call the endpoints below; each workflow is explained in more detail in the following sections. ",-1)),e("div",J,[(n(!0),r(l,null,c(o.workflowSteps,s=>(n(),r("div",{key:s.title,class:"step-item"},[e("span",null,a(s.number),1),e("div",null,[e("h3",null,a(s.title),1),e("p",null,a(s.body),1)])]))),128))]),e("pre",j,[e("code",null,a(o.quickstartCode),1)])]),t[8]||(t[8]=u('<section class="doc-section" id="authentication" data-v-709f703e><h2 data-v-709f703e>Authentication and access</h2><p data-v-709f703e> QuickAdmit admins generate API keys after API Access is purchased. Customers can view their issued keys in the app, but key creation is handled by QuickAdmit operations. Treat API keys like production credentials and rotate them through support if they are exposed. </p><div class="info-table" data-v-709f703e><div data-v-709f703e><strong data-v-709f703e>Header</strong><code data-v-709f703e>Authorization: Bearer qa_live_example</code></div><div data-v-709f703e><strong data-v-709f703e>Scope</strong><span data-v-709f703e>API keys can only access data for the account they were issued for.</span></div><div data-v-709f703e><strong data-v-709f703e>Access requirements</strong><span data-v-709f703e>Active subscription plus paid API Access. Add-on endpoints require their product entitlement.</span></div></div></section>',1)),(n(!0),r(l,null,c(o.endpointGroups,s=>(n(),r("section",{id:s.id,key:s.id,class:"doc-section"},[e("div",Z,[e("h2",null,a(s.title),1),e("p",null,a(s.description),1)]),(n(!0),r(l,null,c(s.endpoints,i=>(n(),r("section",{key:i.method+i.path,class:"endpoint-block"},[e("div",W,[e("span",{class:h(["method-badge","method-"+i.method.toLowerCase()])},a(i.method),3),e("code",null,a(i.path),1)]),e("h3",null,a(i.title),1),e("p",null,a(i.description),1),i.queryExample?(n(),r("div",K,[t[4]||(t[4]=e("strong",null,"Example",-1)),e("code",null,a(i.queryExample),1)])):f("",!0),e("div",{class:h(["endpoint-examples",{"single-example":!i.request}])},[i.request?(n(),r("div",$,[t[5]||(t[5]=e("h4",null,"Request",-1)),e("pre",ee,[e("code",null,a(i.request),1)])])):f("",!0),e("div",null,[t[6]||(t[6]=e("h4",null,"Response",-1)),e("pre",te,[e("code",null,a(i.response),1)])])],2)]))),128)),e("div",ie,[(n(!0),r(l,null,c(s.fieldSections,i=>(n(),r("div",{key:i.title,class:"field-panel"},[e("h3",null,a(i.title),1),i.description?(n(),r("p",ae,a(i.description),1)):f("",!0),e("div",se,[(n(!0),r(l,null,c(i.fields,m=>(n(),r("div",{key:m.name},[e("code",null,a(m.name),1),e("span",null,a(m.description),1)]))),128))])]))),128))])],8,X))),128)),e("section",ne,[t[7]||(t[7]=u('<h2 data-v-709f703e>Pagination, filters, and errors</h2><div class="two-column" data-v-709f703e><div data-v-709f703e><h3 data-v-709f703e>Pagination</h3><p data-v-709f703e> Paginated list endpoints default to <code data-v-709f703e>page=1</code> and <code data-v-709f703e>limit=25</code>. The maximum limit is <code data-v-709f703e>100</code>. Responses include <code data-v-709f703e>total</code>, <code data-v-709f703e>page</code>, and <code data-v-709f703e>limit</code>. </p></div><div data-v-709f703e><h3 data-v-709f703e>Error envelope</h3><p data-v-709f703e> Handler errors use a consistent JSON envelope. Authentication middleware can return <code data-v-709f703e>401</code> or <code data-v-709f703e>403</code> before the request reaches a handler. </p></div></div>',2)),e("pre",re,[e("code",null,a(o.errorExample),1)])]),t[9]||(t[9]=u('<section class="doc-section" id="testing" data-v-709f703e><h2 data-v-709f703e>Testing safely</h2><p data-v-709f703e> Use synthetic patient data when building locally or sharing examples. Only send production PHI from approved systems and never paste API keys, patient identifiers, or payer responses into public tickets or chat tools. </p><div class="testing-callout" data-v-709f703e><strong data-v-709f703e>Rate limiting</strong><span data-v-709f703e> Keep API traffic steady and avoid large request bursts. If a request returns <code data-v-709f703e>429 Too Many Requests</code>, pause and retry with exponential backoff. </span></div><ul class="check-list" data-v-709f703e><li data-v-709f703e>Store API keys in a secret manager or encrypted environment variable.</li><li data-v-709f703e>Use payer schemas to validate required fields before submitting inquiries.</li><li data-v-709f703e>Send every calendar-date request field as <code data-v-709f703e>MM/DD/YYYY</code>, without a time or timezone.</li><li data-v-709f703e>Handle eligibility result errors returned inside <code data-v-709f703e>remote_errors</code>.</li><li data-v-709f703e>Use backoff for temporary <code data-v-709f703e>429</code> and <code data-v-709f703e>5xx</code> responses. Before retrying a Patient Verifier POST after a timeout, check saved history; each accepted submission counts as a new verification.</li></ul></section>',1))])])])}const pe=g(M,[["render",oe],["__scopeId","data-v-709f703e"]]);export{pe as default};
