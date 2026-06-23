import frappe

def extend_bootinfo(bootinfo):
    """Override bootinfo before it is sent to the client"""
    if "app_name" in bootinfo:
        bootinfo["app_name"] = "AiBizzApp"
    
    if "sysdefaults" in bootinfo:
        if "app_name" in bootinfo["sysdefaults"]:
            bootinfo["sysdefaults"]["app_name"] = "AiBizzApp"
            
    # Also override default company/app name in standard strings
    # We shouldn't blank the logo if the user explicitly set it in Navbar Settings
    # bootinfo["app_logo_url"] = ""  

def update_website_context(context):
    """Update website context variables"""
    context["app_name"] = "AiBizzApp"
    context["brand_html"] = "AiBizzApp"
    
    # Overwrite generator
    if "generator" in context:
        context["generator"] = "AiBizzApp"
