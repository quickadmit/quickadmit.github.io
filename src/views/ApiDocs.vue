<template>
  <div class="api-docs-page">
    <section class="docs-shell">
      <aside class="docs-sidebar" aria-label="API documentation navigation">
        <div class="sidebar-title">QuickAdmit API</div>
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="'#' + item.id"
          :class="{ active: activeSectionId === item.id }"
          :aria-current="activeSectionId === item.id ? 'location' : null"
        >
          {{ item.label }}
        </a>
      </aside>

      <article class="docs-content">
        <header class="docs-header" id="overview">
          <div class="docs-header-content">
            <div class="docs-header-copy">
              <div class="eyebrow">API documentation</div>
              <h1>QuickAdmit API</h1>
              <p>
                Build directly into QuickAdmit's eligibility, Blanket VOB,
                Patient Verifier, and payer outage workflows. The API is designed around a single app entry
                point, API-key authentication, and account-level access.
              </p>
            </div>
            <div class="docs-header-visual" aria-hidden="true">
              <img :src="heroImage" alt="" />
            </div>
          </div>
        </header>

        <section class="doc-section" id="quickstart">
          <h2>Quickstart</h2>
          <p>
            Start in the QuickAdmit app. Sign in to your account, open API
            Access, and copy an active API key. Every API request must include
            that key in the authorization header. After that, use any REST
            client or backend service to call the endpoints below; each
            workflow is explained in more detail in the following sections.
          </p>

          <div class="step-grid">
            <div v-for="step in workflowSteps" :key="step.title" class="step-item">
              <span>{{ step.number }}</span>
              <div>
                <h3>{{ step.title }}</h3>
                <p>{{ step.body }}</p>
              </div>
            </div>
          </div>

          <pre class="code-block"><code>{{ quickstartCode }}</code></pre>
        </section>

        <section class="doc-section" id="authentication">
          <h2>Authentication and access</h2>
          <p>
            QuickAdmit admins generate API keys after API Access is purchased.
            Customers can view their issued keys in the app, but key creation is
            handled by QuickAdmit operations. Treat API keys like production
            credentials and rotate them through support if they are exposed.
          </p>

          <div class="info-table">
            <div>
              <strong>Header</strong>
              <code>Authorization: Bearer qa_live_example</code>
            </div>
            <div>
              <strong>Scope</strong>
              <span>API keys can only access data for the account they were issued for.</span>
            </div>
            <div>
              <strong>Access requirements</strong>
              <span>Active subscription plus paid API Access. Add-on endpoints require their product entitlement.</span>
            </div>
          </div>
        </section>

        <section
          v-for="group in endpointGroups"
          :id="group.id"
          :key="group.id"
          class="doc-section"
        >
          <div class="section-heading">
            <h2>{{ group.title }}</h2>
            <p>{{ group.description }}</p>
          </div>

          <section
            v-for="endpoint in group.endpoints"
            :key="endpoint.method + endpoint.path"
            class="endpoint-block"
          >
            <div class="endpoint-header">
              <span class="method-badge" :class="'method-' + endpoint.method.toLowerCase()">
                {{ endpoint.method }}
              </span>
              <code>{{ endpoint.path }}</code>
            </div>
            <h3>{{ endpoint.title }}</h3>
            <p>{{ endpoint.description }}</p>
            <div v-if="endpoint.queryExample" class="query-example">
              <strong>Example</strong>
              <code>{{ endpoint.queryExample }}</code>
            </div>
            <div class="endpoint-examples" :class="{ 'single-example': !endpoint.request }">
              <div v-if="endpoint.request">
                <h4>Request</h4>
                <pre class="code-block"><code>{{ endpoint.request }}</code></pre>
              </div>
              <div>
                <h4>Response</h4>
                <pre class="code-block"><code>{{ endpoint.response }}</code></pre>
              </div>
            </div>
          </section>

          <div class="field-section-grid">
            <div
              v-for="fieldSection in group.fieldSections"
              :key="fieldSection.title"
              class="field-panel"
            >
              <h3>{{ fieldSection.title }}</h3>
              <p v-if="fieldSection.description">{{ fieldSection.description }}</p>
              <div class="field-list">
                <div v-for="field in fieldSection.fields" :key="field.name">
                  <code>{{ field.name }}</code>
                  <span>{{ field.description }}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="doc-section" id="pagination">
          <h2>Pagination, filters, and errors</h2>
          <div class="two-column">
            <div>
              <h3>Pagination</h3>
              <p>
                Paginated list endpoints default to <code>page=1</code> and
                <code>limit=25</code>. The maximum limit is
                <code>100</code>. Responses include <code>total</code>,
                <code>page</code>, and <code>limit</code>.
              </p>
            </div>
            <div>
              <h3>Error envelope</h3>
              <p>
                Handler errors use a consistent JSON envelope. Authentication
                middleware can return <code>401</code> or <code>403</code>
                before the request reaches a handler.
              </p>
            </div>
          </div>
          <pre class="code-block"><code>{{ errorExample }}</code></pre>
        </section>

        <section class="doc-section" id="testing">
          <h2>Testing safely</h2>
          <p>
            Use synthetic patient data when building locally or sharing
            examples. Only send production PHI from approved systems and never
            paste API keys, patient identifiers, or payer responses into public
            tickets or chat tools.
          </p>
          <div class="testing-callout">
            <strong>Rate limiting</strong>
            <span>
              Keep API traffic steady and avoid large request bursts. If a
              request returns <code>429 Too Many Requests</code>, pause and
              retry with exponential backoff.
            </span>
          </div>
          <ul class="check-list">
            <li>Store API keys in a secret manager or encrypted environment variable.</li>
            <li>Use payer schemas to validate required fields before submitting inquiries.</li>
            <li>Send every calendar-date request field as <code>MM/DD/YYYY</code>, without a time or timezone.</li>
            <li>Handle eligibility result errors returned inside <code>remote_errors</code>.</li>
            <li>Use backoff for temporary <code>429</code> and <code>5xx</code> responses. Before retrying a Patient Verifier POST after a timeout, check saved history; each accepted submission counts as a new verification.</li>
          </ul>
        </section>
      </article>
    </section>
  </div>
</template>

<script>
import apiHeroImage from "../assets/api_hero_security.png";

const quickstartCode = `curl --request GET \\
  --url 'https://app.quickadmit.com/api/v2/payers?page=1&limit=25' \\
  --header 'Authorization: Bearer <your_api_key>'`;

const schemaExample = `{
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
}`;

const errorExample = `{
  "code": 400,
  "status": "Bad Request",
  "message": "limit must be less than or equal to 100"
}`;

const responseInquiryDetail = `{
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
}`;

const responseInquiryUpdate = `{
  "inquiry": {
    "id": "inq_01HZXAMPLE000000000000",
    "is_archived": true
  }
}`;

const responseInquiryList = `{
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
}`;

const responseBlanket = `{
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
}`;

const responseBlanketList = `{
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
}`;

const responsePatientStates = `{
  "states": [
    { "name": "California", "abbreviation": "CA" },
    { "name": "Texas", "abbreviation": "TX" }
  ]
}`;

const responsePayers = `{
  "payers": [
    { "id": 1234, "name": "Example Health Plan" }
  ],
  "total": 1,
  "page": 1,
  "limit": 25
}`;

const responsePayerOutages = `{
  "payer_outages": [
    {
      "payer_name": "Example payer",
      "payer_code": "EXAMPLE",
      "failing_percent": 66.67,
      "status": "high"
    }
  ]
}`;

const responsePatientVerification = `{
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
}`;

const responsePatientVerificationList = `{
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
}`;

const responseProviders = `{
  "providers": [
    { "id": 42, "name": "Example Recovery Center" }
  ],
  "total": 1,
  "page": 1,
  "limit": 25
}`;

const responseProvider = `{
  "provider": {
    "id": 42,
    "name": "Example Recovery Center"
  }
}`;

const responseServiceCodes = `{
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
}`;

const endpointGroups = [
  {
    id: "providers",
    title: "Providers",
    description: "Providers identify the facility or account location used when QuickAdmit submits coverage requests. Use them to select the correct providerId for eligibility and Blanket VOB workflows without sending full facility details on every request.",
    endpoints: [
      {
        method: "GET",
        path: "/providers",
        title: "List providers",
        description: "Returns providers available to the account with pagination.",
        query: ["page", "limit"],
        queryExample: "/providers?page=1&limit=25",
        request: null,
        response: responseProviders,
      },
      {
        method: "GET",
        path: "/providers/{id}",
        title: "Get provider",
        description: "Returns one provider by ID.",
        query: [],
        request: null,
        response: responseProvider,
      },
    ],
    fieldSections: [
      {
        title: "Response fields",
        description: "Provider responses are intentionally small so callers can select the right facility without exposing setup details.",
        fields: [
          { name: "provider.id", description: "Provider ID to send in create requests." },
          { name: "provider.name", description: "Display name shown for the facility." },
          { name: "total", description: "Total matching providers before pagination on list responses." },
          { name: "page", description: "Current page number used for the list response." },
          { name: "limit", description: "Page size used for the list response." },
        ],
      },
    ],
  },
  {
    id: "payers",
    title: "Payers",
    description: "Payers represent the supported health plans that can receive eligibility requests. Search payers to choose the right plan, then load the payer schema before creating an inquiry. The schema is the contract for the inquiry request: it tells you which fields to collect, which field combination to use, and which service codes are accepted for that payer.",
    endpoints: [
      {
        method: "GET",
        path: "/payers",
        title: "List or search payers",
        description: "Returns enabled payers. The example searches payer names with pagination.",
        query: ["query", "page", "limit"],
        queryExample: "/payers?query=Aetna&page=1&limit=25",
        request: null,
        response: responsePayers,
      },
      {
        method: "GET",
        path: "/payers/{id}",
        title: "Get payer schema",
        description: "Returns the payer plus the supported schema fields used to build POST /inquiries. Read schema.fields for request field definitions and schema.combos for valid required-field combinations.",
        query: [],
        request: null,
        response: schemaExample,
      },
      {
        method: "GET",
        path: "/payers/outages",
        title: "List payer outages",
        description: "Returns reported payer outages, cached for one hour. This endpoint is not paginated and does not create an inquiry or consume Patient Verifier usage. An absent payer is not proof that it is healthy. No reported outages returns an empty payer_outages array; a failure to retrieve outages returns HTTP 500 with message failed to fetch payer outages.",
        query: [],
        request: null,
        response: responsePayerOutages,
      },
    ],
    fieldSections: [
      {
        title: "Query fields",
        description: "Search is optional; omit query to browse enabled payers with pagination.",
        fields: [
          { name: "query", description: "Optional payer search text." },
          { name: "page", description: "Page number. Defaults to 1." },
          { name: "limit", description: "Page size. Defaults to 25 and cannot exceed 100." },
        ],
      },
      {
        title: "Payer response fields",
        description: "The payer object identifies the plan. The schema object explains how to build an eligibility inquiry for that payer.",
        fields: [
          { name: "payer.id", description: "Payer ID to send as payerId in eligibility create requests." },
          { name: "payer.name", description: "Payer display name." },
          { name: "total", description: "Total matching payers before pagination on list responses." },
        ],
      },
      {
        title: "Payer outage response fields",
        description: "Outage values in the example are fictional. Severity is based on the reported failing percentage.",
        fields: [
          { name: "payer_outages[].payer_name", description: "Payer name." },
          { name: "payer_outages[].payer_code", description: "Payer code, separate from the QuickAdmit payer ID used as payerId." },
          { name: "payer_outages[].failing_percent", description: "Percentage of failing transactions; decimal values are supported." },
          { name: "payer_outages[].status", description: "low: greater than 0% through 33%; medium: greater than 33% through 65%; high: greater than 65%." },
        ],
      },
      {
        title: "Schema fields",
        description: "Every key under schema.fields is a supported field you can send in POST /inquiries. Unsupported fields are omitted.",
        fields: [
          { name: "schema.fields.<field>.name", description: "Request key to send, for example memberId or patientBirthDate." },
          { name: "schema.fields.<field>.label", description: "Human-readable label you can show in your form." },
          { name: "schema.fields.<field>.type", description: "Expected input type, such as text, date, or choice." },
          { name: "schema.fields.<field>.required", description: "Whether the payer marks this field as required." },
          { name: "schema.fields.<field>.allowed", description: "Whether this field can be sent for this payer." },
          { name: "schema.fields.<field>.options", description: "Allowed values for choice fields. Send the option id, not the display name." },
          { name: "schema.fields.subscriberRelationship.options", description: "Relationships supported by this payer. Send the selected option id as subscriberRelationship." },
          { name: "schema.fields.serviceType.options", description: "Service codes available for this payer. Use GET /service-codes for the full supported catalog." },
        ],
      },
      {
        title: "Using schema in POST /inquiries",
        description: "Pick one combo you can satisfy, send every field in that combo, and send the combo index as selectedCombo.",
        fields: [
          { name: "schema.combos", description: "Valid required-field combinations. Each array contains request field names." },
          { name: "schema.combos[0]", description: "If you use the first combo, send selectedCombo: 0 in POST /inquiries." },
          { name: "memberId / patientBirthDate", description: "Example fields from a combo. Send them as top-level inquiry request fields." },
          { name: "subscriberRelationship", description: "When returned by the payer schema, send one id from schema.fields.subscriberRelationship.options." },
          { name: "serviceType", description: "Send one service code or an array of codes from schema.fields.serviceType.options." },
          { name: "payerId", description: "Use payer.id from this response." },
        ],
      },
    ],
  },
  {
    id: "service-codes",
    title: "Service Codes",
    description: "Service codes describe the care categories used on eligibility requests. Use this catalog for supported code names, then use the payer schema to choose the serviceType values available for a specific payer.",
    endpoints: [
      {
        method: "GET",
        path: "/service-codes",
        title: "List service codes",
        description: "Returns the supported service code catalog. This endpoint is not paginated.",
        query: [],
        request: null,
        response: responseServiceCodes,
      },
    ],
    fieldSections: [
      {
        title: "Response fields",
        description: "Send the code value in serviceType when it is allowed by the selected payer schema.",
        fields: [
          { name: "service_codes[].code", description: "Service code value, for example MH or 98." },
          { name: "service_codes[].name", description: "Human-readable service category name." },
        ],
      },
    ],
  },
  {
    id: "eligibility",
    title: "Eligibility",
    description: "Eligibility checks verify a patient's coverage with a specific payer. They return coverage and benefits details when available, which helps estimate patient responsibility such as copayments, deductibles, coinsurance, and out-of-pocket maximums.",
    endpoints: [
      {
        method: "POST",
        path: "/inquiries",
        title: "Create eligibility inquiry",
        description: "Creates a real-time eligibility inquiry and returns the created inquiry detail, including the current status and result details when available. Use GET /inquiries/{id} later when you need to refresh the stored result.",
        query: [],
        request: `{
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
}`,
        response: responseInquiryDetail,
      },
      {
        method: "GET",
        path: "/inquiries",
        title: "List eligibility inquiries",
        description: "Returns stored inquiries for your account. The example filters by member and payer.",
        query: ["memberId", "payerId", "page", "limit"],
        queryExample: "/inquiries?memberId=QA123456789&payerId=1234&page=1&limit=25",
        request: null,
        response: responseInquiryList,
      },
      {
        method: "GET",
        path: "/inquiries/{id}",
        title: "Get eligibility inquiry",
        description: "Returns one inquiry with coverage details when they are stored.",
        query: [],
        request: null,
        response: responseInquiryDetail,
      },
      {
        method: "PATCH",
        path: "/inquiries/{id}",
        title: "Update eligibility inquiry",
        description: "Archives or restores one inquiry for your account.",
        query: [],
        request: `{
  "isArchived": true
}`,
        response: responseInquiryUpdate,
      },
    ],
    fieldSections: [
      {
        title: "Create request fields",
        description: "Required patient fields can vary by payer. Use GET /payers/{id} before submitting.",
        fields: [
          { name: "providerId", description: "Provider ID returned by GET /providers." },
          { name: "payerId", description: "Payer ID returned by GET /payers." },
          { name: "memberId", description: "Subscriber or member identifier." },
          { name: "patientBirthDate", description: "Required format: MM/DD/YYYY (date only; no time or timezone)." },
          { name: "patientFirstName", description: "Patient first name when required by the payer schema." },
          { name: "patientLastName", description: "Patient last name when required by the payer schema." },
          { name: "subscriberRelationship", description: "Relationship option id from schema.fields.subscriberRelationship.options for the selected payer." },
          { name: "serviceType", description: "Service code or array of codes allowed by the payer schema." },
          { name: "asOfDate", description: "Required format: MM/DD/YYYY (date only; no time or timezone). Defaults to today when omitted." },
          { name: "selectedCombo", description: "Zero-based index from schema.combos matching the fields you send." },
        ],
      },
      {
        title: "List filters",
        description: "Use these query parameters on GET /inquiries.",
        fields: [
          { name: "memberId", description: "Filter results by member ID." },
          { name: "payerId", description: "Filter results by payer ID." },
          { name: "page", description: "Page number. Defaults to 1." },
          { name: "limit", description: "Page size. Defaults to 25 and cannot exceed 100." },
        ],
      },
      {
        title: "Update request fields",
        description: "Use PATCH /inquiries/{id} to change the archive state of one inquiry.",
        fields: [
          { name: "isArchived", description: "Set true to archive the inquiry, or false to restore it." },
        ],
      },
      {
        title: "Response fields",
        description: "Create and detail responses return the full inquiry object. List responses return compact inquiry rows for history screens.",
        fields: [
          { name: "inquiry.id", description: "QuickAdmit inquiry ID." },
          { name: "patient_first_name / patient_last_name", description: "Patient name stored on the inquiry." },
          { name: "member_id", description: "Member ID when available." },
          { name: "date", description: "Inquiry created date formatted as MM/DD/YYYY." },
          { name: "status", description: "Processing status, for example pending, complete, error, expired, or draft." },
          { name: "plan_status", description: "Eligibility plan status, for example active, inactive, unknown, or unavailable." },
          { name: "is_archived", description: "Whether the inquiry is archived." },
          { name: "payer", description: "Payer object with id and name." },
          { name: "provider", description: "Provider object with id and name." },
          { name: "coverage", description: "Readable eligibility result details when stored." },
          { name: "coverage.patient.relationship", description: "Relationship returned by the payer in the stored coverage result; separate from the submitted subscriberRelationship option id." },
          { name: "alerts", description: "Account alerts that matched the inquiry result." },
          { name: "alerts[].message", description: "Alert text configured for the account." },
          { name: "alerts[].color", description: "Alert color configured for display, such as yellow." },
          { name: "record_updates", description: "Notes for submitted values that differ from returned coverage details." },
          { name: "record_updates[].field", description: "Request field that differs, such as memberId, patientBirthDate, or patientName." },
          { name: "record_updates[].message", description: "Ready-to-display update note for the customer record." },
          { name: "record_updates[].submitted / record_updates[].returned", description: "Submitted value and returned value for the field." },
          { name: "remote_errors", description: "Eligibility result errors returned with an otherwise stored result." },
        ],
      },
    ],
  },
  {
    id: "blanket-vob",
    title: "Blanket VOB",
    description: "Blanket VOB helps find a patient's active health plans using demographic information such as name, date of birth, and state. It is useful when the payer is unknown or when a standard eligibility check is not possible.",
    endpoints: [
      {
        method: "POST",
        path: "/blanket-vobs",
        title: "Create Blanket VOB",
        description: "Runs a Blanket VOB search using patient demographics. Requires Blanket VOB access.",
        query: [],
        request: `{
  "providerId": 42,
  "patientState": "CA",
  "patientFirstName": "John",
  "patientLastName": "Smith",
  "patientDOB": "05/23/1997",
  "doS_StartDate": "08/10/2026",
  "doS_EndDate": "08/10/2026"
}`,
        response: responseBlanket,
      },
      {
        method: "GET",
        path: "/blanket-vobs/patient-states",
        title: "List patient states",
        description: "Returns the state names and abbreviations accepted by Blanket VOB create requests.",
        query: [],
        request: null,
        response: responsePatientStates,
      },
      {
        method: "GET",
        path: "/blanket-vobs",
        title: "List Blanket VOBs",
        description: "Returns stored Blanket VOB searches. The example filters by member and payer.",
        query: ["memberId", "payerId", "page", "limit"],
        queryExample: "/blanket-vobs?memberId=QA123456789&payerId=1234&page=1&limit=25",
        request: null,
        response: responseBlanketList,
      },
      {
        method: "GET",
        path: "/blanket-vobs/{id}",
        title: "Get Blanket VOB",
        description: "Returns one Blanket VOB with readable payer and plan details.",
        query: [],
        request: null,
        response: responseBlanket,
      },
    ],
    fieldSections: [
      {
        title: "Create request fields",
        description: "Use synthetic test patients when building locally or sharing examples.",
        fields: [
          { name: "providerId", description: "Provider ID returned by GET /providers." },
          { name: "patientState", description: "Two-letter abbreviation returned by GET /blanket-vobs/patient-states." },
          { name: "patientFirstName", description: "Patient first name." },
          { name: "patientLastName", description: "Patient last name." },
          { name: "patientDOB", description: "Required format: MM/DD/YYYY (date only; no time or timezone)." },
          { name: "doS_StartDate", description: "Required format: MM/DD/YYYY (date only; no time or timezone)." },
          { name: "doS_EndDate", description: "Required format: MM/DD/YYYY (date only; no time or timezone)." },
          { name: "patientSSN", description: "Optional patient SSN when available." },
        ],
      },
      {
        title: "Patient state response fields",
        description: "Use the abbreviation in a Blanket VOB create request.",
        fields: [
          { name: "states[].name", description: "Human-readable state name." },
          { name: "states[].abbreviation", description: "Two-letter value to send as patientState." },
        ],
      },
      {
        title: "List filters",
        description: "Use these query parameters on GET /blanket-vobs.",
        fields: [
          { name: "memberId", description: "Filter results by member ID." },
          { name: "payerId", description: "Filter results by payer ID." },
          { name: "page", description: "Page number. Defaults to 1." },
          { name: "limit", description: "Page size. Defaults to 25 and cannot exceed 100." },
        ],
      },
      {
        title: "Response fields",
        description: "Detail responses include payer-specific plan details when available.",
        fields: [
          { name: "blanket_vob.id", description: "QuickAdmit Blanket VOB ID." },
          { name: "patient_first_name / patient_last_name", description: "Patient name stored on the Blanket VOB." },
          { name: "member_id", description: "Member ID found or used for the search." },
          { name: "status", description: "Request status, for example pending, complete, or error." },
          { name: "provider", description: "Provider object with id and name." },
          { name: "payers", description: "Payer results found for the patient." },
          { name: "payers[].plan_response", description: "Readable plan details such as deductible, out-of-pocket, contacts, and service details." },
          { name: "remote_errors", description: "Result errors returned with an otherwise stored result." },
        ],
      },
    ],
  },
  {
    id: "patient-verifier",
    title: "Patient Verifier",
    description: "Find and confirm patient information, including address, DOB, and SSN, using demographic details.",
    endpoints: [
      {
        method: "POST",
        path: "/patient-verifications",
        title: "Create patient verification",
        description: "Creates a search and returns HTTP 200 with the saved verification. Each accepted POST counts as one verification, including repeated criteria, reused results, and error results.",
        query: [],
        request: `{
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
}`,
        response: responsePatientVerification,
      },
      {
        method: "GET",
        path: "/patient-verifications",
        title: "List patient verifications",
        description: "Returns saved history, newest first. Patient name and DOB filters are combined with OR; account scope and status apply to every result.",
        query: ["patientFirstName", "patientLastName", "patientDOB", "status", "page", "limit"],
        queryExample: "/patient-verifications?patientLastName=Doe&status=complete&page=1&limit=25",
        request: null,
        response: responsePatientVerificationList,
      },
      {
        method: "GET",
        path: "/patient-verifications/states",
        title: "List patient verification states",
        description: "Returns the state names and abbreviations accepted in address.state when creating a patient verification. This endpoint is not paginated.",
        query: [],
        request: null,
        response: responsePatientStates,
      },
      {
        method: "GET",
        path: "/patient-verifications/{id}",
        title: "Get patient verification",
        description: "Returns one saved patient verification with matched patient details when available.",
        query: [],
        request: null,
        response: responsePatientVerification,
      },
    ],
    fieldSections: [
      {
        title: "Create request fields",
        description: "A minimum request is {\"patientLastName\":\"Doe\"}. All other fields are optional. Names and address text are trimmed, repeated whitespace is collapsed, and text is normalized to uppercase.",
        fields: [
          { name: "patientLastName", description: "Required and cannot be blank. Maximum 250 characters." },
          { name: "patientFirstName", description: "Optional patient first name; maximum 250 characters." },
          { name: "patientMiddleName", description: "Optional patient middle name; maximum 250 characters." },
          { name: "patientDOB", description: "Optional calendar date in MM/DD/YYYY format, without a time or timezone. Invalid dates and future DOBs are rejected." },
          { name: "patientSSN", description: "Optional last four digits or full nine-digit SSN. Spaces and hyphens are removed before validation." },
          { name: "address.addressLine1", description: "Optional building number and street, e.g. 123 Main Street. Maximum 250 characters." },
          { name: "address.addressLine2", description: "Optional apartment, suite, or unit, e.g. Apt 4B. Maximum 250 characters." },
          { name: "address.city", description: "Optional city; maximum 250 characters." },
          { name: "address.state", description: "Optional supported two-letter US state abbreviation. Use GET /patient-verifications/states to list supported states." },
          { name: "address.zipCode", description: "Optional five-digit ZIP or ZIP+4, such as 90001 or 90001-1234." },
        ],
      },
      {
        title: "Patient state response fields",
        description: "Use the abbreviation in address.state when creating a patient verification.",
        fields: [
          { name: "states[].name", description: "Human-readable state name." },
          { name: "states[].abbreviation", description: "Two-letter value to send as address.state." },
        ],
      },
      {
        title: "List filters",
        description: "Use these query parameters on GET /patient-verifications. Multiple patient-name/DOB filters match any of those patient criteria.",
        fields: [
          { name: "patientFirstName", description: "Optional case-insensitive partial first-name search." },
          { name: "patientLastName", description: "Optional case-insensitive partial last-name search." },
          { name: "patientDOB", description: "Optional exact DOB match in MM/DD/YYYY format." },
          { name: "status", description: "Optional exact pending, complete, no_match, or error filter." },
          { name: "page", description: "Page number. Defaults to 1." },
          { name: "limit", description: "Page size. Defaults to 25 and cannot exceed 100." },
        ],
      },
      {
        title: "Response fields and statuses",
        description: "Create and detail responses use patient_verification; history uses patient_verifications.",
        fields: [
          { name: "id", description: "QuickAdmit verification ID used by the details endpoint." },
          { name: "patient_first_name", description: "Patient first name stored on the verification." },
          { name: "patient_last_name", description: "Patient last name stored on the verification." },
          { name: "dob", description: "Patient date of birth stored on the verification, formatted as MM/DD/YYYY." },
          { name: "status", description: "Verification status: pending, complete, no_match, or error." },
          { name: "patients_found", description: "Number of matched patients, separate from the number of billable searches." },
          { name: "patients[]", description: "Matched patient first_name, middle_name, last_name, dob, ssn, match_score, and address." },
          { name: "patients[].match_score", description: "Number from 0 through 99, or null when unavailable." },
          { name: "patients[].address", description: "Matched patient address: address_line1, address_line2, city, state, zip_code, and reported_date." },
          { name: "message", description: "Included on error details with a readable failure message." },
          { name: "date", description: "Creation date in America/Los_Angeles, formatted as MM/DD/YYYY." },
          { name: "user", description: "Name of the active account manager attributed to the API-created verification." },
        ],
      },
      {
        title: "Usage, retries, and errors",
        description: "Each accepted POST is a separate submission. There is no client request ID or idempotency key. After a timeout, check saved history before submitting again. Input validation failures and requests rejected before reservation do not consume usage; GET requests do not consume usage.",
        fields: [
          { name: "Allowance", description: "Accepted searches count toward the current billing-period allowance. Additional usage requires the Patient Verifier billing item for the current plan. Multiple matches still count as one verification." },
          { name: "400", description: "Malformed create JSON or invalid history filters." },
          { name: "403", description: "Allowance reached without additional billing, or no qualifying subscription with a current billing period. Standard API access checks also apply." },
          { name: "409", description: "The account has no active manager for API attribution." },
          { name: "422", description: "Invalid create fields return an errors object. Missing last name returns {\"errors\":{\"patientLastName\":\"Last name is required.\"}}." },
        ],
      },
    ],
  },
];

const navItems = [
  { id: "overview", label: "Overview" },
  { id: "quickstart", label: "Quickstart" },
  { id: "authentication", label: "Authentication" },
  { id: "providers", label: "Providers" },
  { id: "payers", label: "Payers" },
  { id: "service-codes", label: "Service Codes" },
  { id: "eligibility", label: "Eligibility" },
  { id: "blanket-vob", label: "Blanket VOB" },
  { id: "patient-verifier", label: "Patient Verifier" },
  { id: "pagination", label: "Pagination and errors" },
  { id: "testing", label: "Testing safely" },
];

export default {
  name: "ApiDocs",
  data() {
    return {
      navItems,
      activeSectionId: "overview",
      activeSectionFrame: null,
      heroImage: apiHeroImage,
      quickstartCode,
      errorExample,
      endpointGroups,
      workflowSteps: [
        {
          number: "1",
          title: "Sign in",
          body: "Log in to the QuickAdmit account that has API Access enabled.",
        },
        {
          number: "2",
          title: "Open API Access",
          body: "Go to API Access from account settings and review the keys issued for the account.",
        },
        {
          number: "3",
          title: "Copy a key",
          body: "Copy an active API key and store it securely in your application configuration.",
        },
        {
          number: "4",
          title: "Call the API",
          body: "Use any REST client or backend HTTP client and include Authorization: Bearer <your_api_key> on every request.",
        },
      ],
    };
  },
  mounted() {
    window.addEventListener("scroll", this.queueActiveSectionUpdate, { passive: true });
    window.addEventListener("resize", this.queueActiveSectionUpdate);
    this.$nextTick(this.updateActiveSection);
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.queueActiveSectionUpdate);
    window.removeEventListener("resize", this.queueActiveSectionUpdate);

    if (this.activeSectionFrame) {
      window.cancelAnimationFrame(this.activeSectionFrame);
    }
  },
  methods: {
    queueActiveSectionUpdate() {
      if (this.activeSectionFrame) {
        return;
      }

      this.activeSectionFrame = window.requestAnimationFrame(() => {
        this.activeSectionFrame = null;
        this.updateActiveSection();
      });
    },
    updateActiveSection() {
      const sections = this.navItems
        .map((item) => document.getElementById(item.id))
        .filter(Boolean);

      if (!sections.length) {
        return;
      }

      let activeSectionId = sections[0].id;
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= 140) {
          activeSectionId = section.id;
        }
      });

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        activeSectionId = sections[sections.length - 1].id;
      }

      this.activeSectionId = activeSectionId;
    },
  },
};
</script>

<style scoped>
.api-docs-page {
  background: #f6f7fb;
  color: #1c1d2a;
}

.docs-shell {
  display: grid;
  grid-template-columns: 248px minmax(0, 1fr);
  gap: 2rem;
  max-width: 1440px;
  margin: 0 auto;
  padding: 2rem 1.5rem 5rem;
}

.docs-sidebar {
  position: sticky;
  top: 96px;
  align-self: start;
  background: #ffffff;
  border: 1px solid #e2e7f0;
  border-radius: 8px;
  padding: 1rem;
}

.sidebar-title {
  color: #0f172a;
  font-size: 0.86rem;
  font-weight: 800;
  margin-bottom: 0.75rem;
  text-transform: uppercase;
}

.docs-sidebar a {
  border-left: 3px solid transparent;
  border-radius: 6px;
  display: block;
  color: #536071;
  font-size: 0.92rem;
  font-weight: 600;
  padding: 0.55rem 0.65rem;
  text-decoration: none;
}

.docs-sidebar a:hover {
  color: #2563eb;
}

.docs-sidebar a.active {
  background: #eef2ff;
  border-left-color: #2563eb;
  color: #1d4ed8;
  font-weight: 800;
}

.docs-content {
  min-width: 0;
}

.docs-header,
.doc-section {
  background: #ffffff;
  border: 1px solid #e2e7f0;
  border-radius: 8px;
  margin-bottom: 1rem;
  padding: 2rem;
  scroll-margin-top: 96px;
}

.docs-header {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #134e4a 100%);
  color: #ffffff;
  overflow: hidden;
  padding: 0;
}

.docs-header-content {
  align-items: center;
  display: grid;
  gap: 1.5rem;
  grid-template-columns: minmax(0, 1fr) minmax(300px, 40%);
  min-height: 320px;
  padding: 2rem;
}

.docs-header-copy {
  max-width: 760px;
  position: relative;
  z-index: 1;
}

.docs-header-visual {
  align-self: stretch;
  display: flex;
  justify-content: flex-end;
  margin: -0.75rem -1rem -1.75rem 0;
  min-height: 260px;
  pointer-events: none;
}

.docs-header-visual img {
  align-self: flex-end;
  filter: drop-shadow(0 24px 36px rgba(8, 15, 35, 0.34));
  max-height: 330px;
  object-fit: contain;
  object-position: right bottom;
  opacity: 0.95;
  width: min(100%, 520px);
}

.eyebrow {
  color: #67e8f9;
  font-size: 0.82rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  margin-bottom: 0.75rem;
  text-transform: uppercase;
}

h1,
h2,
h3,
h4,
p {
  letter-spacing: 0;
}

h1 {
  font-size: 2.75rem;
  font-weight: 850;
  line-height: 1.08;
  margin: 0 0 1rem;
}

h2 {
  color: #0f172a;
  font-size: 1.55rem;
  font-weight: 800;
  margin: 0 0 0.75rem;
}

h3 {
  color: #111827;
  font-size: 1.05rem;
  font-weight: 750;
  margin: 0 0 0.4rem;
}

h4 {
  color: #475569;
  font-size: 0.78rem;
  font-weight: 800;
  margin: 0 0 0.5rem;
  text-transform: uppercase;
}

p {
  color: #536071;
  font-size: 1rem;
  line-height: 1.7;
  margin: 0 0 1rem;
}

.docs-header p {
  color: #dbeafe;
  max-width: 760px;
}

code {
  background: #eef2ff;
  border: 1px solid #dbe4ff;
  border-radius: 6px;
  color: #1d4ed8;
  font-family: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
  font-size: 0.9em;
  padding: 0.12rem 0.35rem;
}

.step-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
  margin: 1.25rem 0;
}

.step-item {
  border: 1px solid #e2e7f0;
  border-radius: 8px;
  display: flex;
  gap: 0.85rem;
  padding: 1rem;
}

.step-item > span {
  align-items: center;
  background: #0891b2;
  border-radius: 999px;
  color: #ffffff;
  display: inline-flex;
  flex: 0 0 28px;
  font-size: 0.84rem;
  font-weight: 800;
  height: 28px;
  justify-content: center;
}

.step-item p {
  font-size: 0.94rem;
  margin: 0;
}

.code-block {
  background: #0b1120;
  border: 1px solid #1e293b;
  border-radius: 8px;
  color: #dbeafe;
  font-size: 0.86rem;
  line-height: 1.65;
  margin: 0;
  overflow-x: auto;
  padding: 1rem;
  white-space: pre;
}

.code-block code {
  background: transparent;
  border: 0;
  color: inherit;
  padding: 0;
}

.info-table {
  border: 1px solid #e2e7f0;
  border-radius: 8px;
  overflow: hidden;
}

.info-table div {
  align-items: start;
  border-bottom: 1px solid #e2e7f0;
  display: grid;
  gap: 1rem;
  grid-template-columns: 180px minmax(0, 1fr);
  padding: 0.95rem 1rem;
}

.info-table div:last-child {
  border-bottom: 0;
}

.info-table strong {
  color: #0f172a;
}

.info-table span {
  color: #536071;
}

.two-column {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin-bottom: 1rem;
}

.endpoint-block {
  border: 1px solid #e2e7f0;
  border-radius: 8px;
  margin-top: 1rem;
  padding: 1.25rem;
}

.endpoint-header {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-bottom: 0.75rem;
}

.method-badge {
  border-radius: 6px;
  color: #ffffff;
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 850;
  min-width: 54px;
  padding: 0.3rem 0.45rem;
  text-align: center;
}

.method-get {
  background: #2563eb;
}

.method-post {
  background: #059669;
}

.method-patch {
  background: #b45309;
}

.query-example {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.75rem 0 1rem;
}

.query-example strong {
  color: #0f172a;
  margin-right: 0.25rem;
}

.query-example code {
  max-width: 100%;
  overflow-wrap: anywhere;
  white-space: normal;
}

.endpoint-examples {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.endpoint-examples.single-example {
  grid-template-columns: minmax(0, 1fr);
}

.section-heading {
  margin-bottom: 0.5rem;
}

.field-section-grid {
  display: grid;
  gap: 1rem;
  margin-top: 1rem;
}

.field-panel h3 {
  margin-bottom: 0.35rem;
}

.field-panel p {
  font-size: 0.94rem;
}

.field-list {
  border: 1px solid #e2e7f0;
  border-radius: 8px;
  overflow: hidden;
}

.field-list div {
  align-items: start;
  border-bottom: 1px solid #e2e7f0;
  display: grid;
  gap: 1rem;
  grid-template-columns: minmax(0, 180px) minmax(0, 1fr);
  padding: 0.9rem 1rem;
}

.field-list div:last-child {
  border-bottom: 0;
}

.field-list code {
  display: inline-block;
  line-height: 1.45;
  max-width: 100%;
  overflow-wrap: anywhere;
  white-space: normal;
  word-break: break-word;
}

.field-list span {
  color: #536071;
}

.testing-callout {
  background: #f8fafc;
  border: 1px solid #bfdbfe;
  border-radius: 8px;
  margin-bottom: 1rem;
  padding: 1rem;
}

.testing-callout strong {
  color: #0f172a;
  display: block;
  margin-bottom: 0.35rem;
}

.testing-callout span {
  color: #536071;
  display: block;
  line-height: 1.65;
}

.check-list {
  color: #536071;
  line-height: 1.8;
  margin: 0;
  padding-left: 1.2rem;
}

@media screen and (max-width: 1100px) {
  .docs-shell {
    grid-template-columns: 1fr;
  }

  .docs-sidebar {
    position: static;
  }

  .docs-sidebar a {
    display: inline-block;
    margin-right: 0.75rem;
  }
}

@media screen and (max-width: 760px) {
  .docs-shell {
    padding: 1rem 0.75rem 3rem;
  }

  .doc-section {
    padding: 1.25rem;
  }

  .docs-header-content {
    grid-template-columns: 1fr;
    min-height: auto;
    padding: 1.25rem;
  }

  .docs-header-visual {
    margin: 0 -0.75rem -1rem;
    min-height: 180px;
  }

  .docs-header-visual img {
    max-height: 220px;
    width: 100%;
  }

  h1 {
    font-size: 2rem;
  }

  .step-grid,
  .two-column,
  .endpoint-examples,
  .info-table div,
  .field-list div {
    grid-template-columns: 1fr;
  }
}
</style>

<style scoped>
/* Lovable landing-page design system overrides */
.api-docs-page {
  min-height: 100vh;
  background: var(--qa-background);
  color: var(--qa-ink);
}

.docs-shell {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 36px;
  width: min(1480px, calc(100% - 48px));
  margin: 0 auto;
  padding: 52px 0 96px;
}

.docs-sidebar {
  position: sticky;
  top: 98px;
  align-self: start;
  max-height: calc(100vh - 122px);
  overflow-y: auto;
  padding: 18px;
  border: 1px solid var(--qa-border);
  border-radius: 16px;
  background: rgba(255, 255, 255, .86);
  box-shadow: var(--qa-shadow-card);
  backdrop-filter: blur(16px);
}

.sidebar-title {
  margin-bottom: 12px;
  padding: 0 10px 12px;
  border-bottom: 1px solid var(--qa-border);
  color: var(--qa-ink);
  font-family: var(--qa-heading-font);
  font-size: 15px;
  font-weight: 700;
}

.docs-sidebar a {
  display: block;
  margin: 3px 0;
  padding: 9px 10px;
  border-radius: 9px;
  color: var(--qa-muted);
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
}

.docs-sidebar a:hover,
.docs-sidebar a.active {
  color: var(--qa-primary);
  background: var(--qa-primary-soft);
}

.docs-content {
  min-width: 0;
  width: 100%;
}

.docs-header {
  position: relative;
  overflow: hidden;
  margin: 0 0 24px;
  padding: 54px;
  border: 1px solid var(--qa-border);
  border-radius: 24px;
  background: var(--qa-hero-gradient);
  box-shadow: var(--qa-shadow-card);
}

.docs-header::after {
  content: "";
  position: absolute;
  inset: 0;
  opacity: .22;
  background-image: radial-gradient(circle at 1px 1px, rgba(124, 77, 222, .25) 1px, transparent 0);
  background-size: 25px 25px;
  pointer-events: none;
}

.docs-header-content {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(220px, .7fr);
  align-items: center;
  gap: 32px;
}

.eyebrow {
  display: inline-flex;
  padding: 7px 11px;
  border-radius: 999px;
  color: var(--qa-primary);
  background: var(--qa-primary-soft);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .12em;
  text-transform: uppercase;
}

.docs-header h1 {
  margin: 18px 0 14px;
  color: var(--qa-ink);
  font-family: var(--qa-heading-font);
  font-size: clamp(42px, 6vw, 64px);
  line-height: 1;
  letter-spacing: -.05em;
}

.docs-header p {
  margin: 0;
  color: var(--qa-muted);
  font-size: 16px;
  line-height: 1.75;
}

.docs-header-visual {
  padding: 14px;
  border: 1px solid rgba(255, 255, 255, .75);
  border-radius: 18px;
  background: rgba(255, 255, 255, .65);
  box-shadow: var(--qa-shadow-float);
  transform: rotate(2deg);
}

.docs-header-visual img {
  display: block;
  width: 100%;
  border-radius: 12px;
}

.doc-section {
  scroll-margin-top: 90px;
  margin: 24px 0 0;
  padding: 38px;
  border: 1px solid var(--qa-border);
  border-radius: 20px;
  background: #fff;
  box-shadow: var(--qa-shadow-card);
}

.doc-section h2,
.doc-section h3,
.doc-section h4 {
  color: var(--qa-ink);
  font-family: var(--qa-heading-font);
}

.doc-section h2 {
  margin: 0 0 14px;
  font-size: 30px;
  letter-spacing: -.035em;
}

.doc-section h3 { font-size: 18px; }
.doc-section h4 { font-size: 12px; letter-spacing: .08em; text-transform: uppercase; }
.doc-section > p,
.section-heading p,
.endpoint-block > p,
.field-panel > p,
.two-column p {
  color: var(--qa-muted);
  line-height: 1.75;
}

.step-grid,
.two-column,
.field-section-grid,
.endpoint-examples {
  display: grid;
  gap: 14px;
}

.step-grid { grid-template-columns: repeat(3, 1fr); margin: 28px 0; }
.step-item {
  display: grid;
  grid-template-columns: 30px 1fr;
  gap: 11px;
  padding: 16px;
  border: 1px solid var(--qa-border);
  border-radius: 13px;
  background: #fff;
}
.step-item > span {
  display: grid;
  width: 28px;
  height: 28px;
  place-items: center;
  border-radius: 50%;
  color: #fff;
  background: var(--qa-primary);
  font-size: 11px;
  font-weight: 800;
}
.step-item h3 { margin: 3px 0 6px; font-size: 13px; }
.step-item p { margin: 0; color: var(--qa-muted); font-size: 12px; line-height: 1.55; }

.info-table,
.field-panel,
.testing-callout {
  overflow: hidden;
  border: 1px solid var(--qa-border);
  border-radius: 14px;
  background: #fcfbfd;
}
.info-table > div {
  display: grid;
  grid-template-columns: 170px 1fr;
  gap: 18px;
  padding: 17px 19px;
  border-bottom: 1px solid var(--qa-border);
}
.info-table > div:last-child { border-bottom: 0; }
.info-table strong { font-family: var(--qa-heading-font); font-size: 13px; }
.info-table span { color: var(--qa-muted); }

.endpoint-block {
  margin-top: 24px;
  padding: 26px;
  border: 1px solid var(--qa-border);
  border-radius: 16px;
  background: #fff;
}
.endpoint-header { display: flex; align-items: center; gap: 10px; }
.method-badge {
  padding: 6px 9px;
  border-radius: 7px;
  font-family: var(--qa-heading-font);
  font-size: 10px;
  font-weight: 800;
}
.method-get { color: #17744a; background: #e9f8f0; }
.method-post { color: #6740b5; background: var(--qa-primary-soft); }
.method-put,
.method-patch { color: #916513; background: #fff7df; }
.method-delete { color: #a23d3d; background: #fff0f0; }
.endpoint-header code { color: var(--qa-ink); font-size: 13px; font-weight: 700; }
.endpoint-block > h3 { margin: 20px 0 8px; font-size: 19px; }
.query-example { margin: 18px 0; padding: 13px; border-radius: 10px; background: var(--qa-primary-soft); }
.query-example strong { margin-right: 10px; color: var(--qa-primary); }
.endpoint-examples { grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 20px; }
.endpoint-examples.single-example { grid-template-columns: 1fr; }
.endpoint-examples > div:last-child .code-block {
  overflow-x: hidden;
  white-space: pre-wrap;
}
.endpoint-examples > div:last-child .code-block code {
  overflow-wrap: anywhere;
  word-break: break-word;
}

#providers .endpoint-block {
  margin-top: 18px;
  padding: 18px 0 26px;
  border: 0;
  border-bottom: 1px solid var(--qa-border);
  border-radius: 0;
  background: transparent;
}
#providers .endpoint-block:last-of-type {
  padding-bottom: 8px;
  border-bottom: 0;
}
#providers .endpoint-block > h3 { margin-top: 16px; }
#providers .query-example { margin: 14px 0; }
#providers .endpoint-examples { margin-top: 16px; }

.code-block {
  margin: 14px 0 0;
  padding: 20px;
  overflow-x: auto;
  border: 1px solid rgba(255, 255, 255, .06);
  border-radius: 13px;
  color: #d9d4df;
  background: #302e34;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .04);
  font-size: 12px;
  line-height: 1.7;
}

.field-section-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 24px; }
.field-panel { padding: 22px; }
.field-panel h3 { margin: 0 0 12px; }
.field-list > div { display: grid; grid-template-columns: minmax(110px, .7fr) 1.3fr; gap: 12px; padding: 12px 0; border-top: 1px solid var(--qa-border); }
.field-list code { color: var(--qa-primary); font-weight: 700; }
.field-list span { color: var(--qa-muted); font-size: 12px; line-height: 1.55; }
.two-column { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.testing-callout { display: flex; gap: 18px; margin: 22px 0; padding: 18px; border-color: #dfd1ff; background: var(--qa-primary-soft); }
.testing-callout strong { color: var(--qa-primary); }
.testing-callout span { color: #674d8b; }
.check-list { padding-left: 20px; color: var(--qa-muted); line-height: 1.8; }

@media (max-width: 980px) {
  .docs-shell { grid-template-columns: 1fr; gap: 20px; width: calc(100% - 32px); padding-top: 26px; }
  .docs-sidebar { position: static; display: flex; gap: 5px; max-height: none; overflow-x: auto; white-space: nowrap; }
  .sidebar-title { display: none; }
  .docs-sidebar a { flex: none; }
}

@media (max-width: 680px) {
  .docs-header { padding: 34px 24px; border-radius: 18px; }
  .docs-header-content { grid-template-columns: 1fr; }
  .docs-header-visual { display: none; }
  .doc-section { padding: 25px 20px; border-radius: 16px; }
  .step-grid,
  .endpoint-examples,
  .field-section-grid,
  .two-column { grid-template-columns: 1fr; }
  .info-table > div { grid-template-columns: 1fr; gap: 7px; }
  .field-list > div { grid-template-columns: 1fr; gap: 5px; }
  .endpoint-block { padding: 20px 16px; }
  .endpoint-header { align-items: flex-start; flex-direction: column; }
  .endpoint-header code { overflow-wrap: anywhere; }
}
</style>
