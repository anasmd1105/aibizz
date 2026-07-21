import frappe
from crm.lead_syncing.doctype.lead_sync_source.facebook import FacebookSyncSource
from frappe.integrations.utils import make_get_request

def custom_fetch_leads(self):
	url = self.get_api_url(f"/{self.form_id}/leads")
	params = {
		"access_token": self.access_token,
		"fields": "id,created_time,field_data",
		"limit": 100000,  # TODO: pagination
	}

	filtering = []
	if self.last_synced_at:
		timestamp = int(frappe.utils.data.get_timestamp(self.last_synced_at))
		filtering.append({'field':'time_created','operator':'GREATER_THAN','value':timestamp})
		params['filtering'] = frappe.as_json(filtering)

	return make_get_request(
		url,
		params=params,
	).get("data", [])

FacebookSyncSource.fetch_leads = custom_fetch_leads
